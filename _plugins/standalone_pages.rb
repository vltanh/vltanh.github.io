# The standalone interactive pages live in standalone/, one folder each, and are
# published at the root of the site: standalone/netgen/index.html is served at
# /netgen/. Their addresses do not show where the files are kept.
#
# Jekyll reads the files of standalone/ as static files under /standalone/. This
# plugin gives each of them standalone/ as its base folder, so that Jekyll and
# every other plugin see a file of the site root. It covers static files only: a
# file with front matter is a page, and is published under /standalone/.

module StandalonePages
  FOLDER = "standalone"

  def self.rebase(site)
    base = File.join(site.source, FOLDER)
    inside = base + File::SEPARATOR
    minified = defined?(Jekyll::Terser::JSFile) ? Jekyll::Terser::JSFile : nil

    site.static_files.map! do |file|
      next file unless file.path.start_with?(inside)

      dir = File.dirname(file.path).sub(base, "")
      if minified && file.is_a?(minified)
        minified.new(site, base, dir, file.name, terser(site))
      else
        Jekyll::StaticFile.new(site, base, dir, file.name)
      end
    end
  end

  # One minifier for all the scripts, set up as jekyll-terser sets up its own.
  def self.terser(site)
    @terser ||= ::Terser.new((site.config["terser"] || {}).transform_keys(&:to_sym))
  end

  # Once the files are read, before any plugin lists them (the sitemap does).
  Jekyll::Hooks.register :site, :post_read do |site|
    rebase(site)
  end

  # jekyll-terser replaces each script with one of its own files, placed by where
  # the script is kept. This runs after it and places those at the root again.
  class AfterTerser < Jekyll::Generator
    priority :low

    def generate(site)
      StandalonePages.rebase(site)
    end
  end
end
