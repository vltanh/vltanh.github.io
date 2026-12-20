---
layout: page
title: Formal Network Science
permalink: /projects/formal-network-science/
description: Lean 4 formalizations of papers on network science, each audited against the paper, grown as a tree of repositories, from a shared root library through hubs of methods and of theory to the papers.
img: assets/img/formal-network-science/network.svg
og_image: /assets/img/formal-network-science/og.png
importance: 13
category: work
project_intro: true
icons:
  - file: assets/img/icons/lean_logo.svg
repository:
  - formal-network-science/lean4-netsci
---

Network science studies systems through the graphs of their connections: people and the people they know, papers and the papers they cite, proteins and the proteins they bind. Two of its main tasks are to find the communities of a network, groups of nodes joined more densely to each other than to the rest, and to generate synthetic networks, either like an observed one or with communities planted in them as a benchmark for the methods that find communities. Many of these methods come with theorems: that a model's likelihood counts exactly the graphs it can produce, that an algorithm recovers the planted communities whenever their signal is above a threshold, that a sampler can reach every graph with the given degrees. The proofs mix combinatorics, probability, linear algebra and statistics, run over many pages and supplements, and are rarely checked line by line.

[This project](https://github.com/formal-network-science) formalizes papers of the field in Lean 4, with Mathlib, and audits each one against its text. The formalization states every result of the paper, proves it by the paper's own argument wherever that argument works, and a report lists what is false as printed, which hypotheses are missing, which steps have gaps, and how each was repaired.

<div class="row justify-content-center">
  <div class="col-sm-12 mt-3 mt-md-0">
    {% include figure.liquid path="assets/img/formal-network-science/network.svg" class="img-fluid" alt="A network around a core of central nodes, its communities gathered round it: theory on the left, in warm colours, and methods on the right, in cool ones." caption="The collection as a network around its core: theory on the left, in warm colours, and methods on the right, in cool ones." %}
  </div>
</div>

<p style="text-align:center; margin-top:1rem;"><a href="https://formal-network-science.vltanh.me/">open the catalogue at formal-network-science.vltanh.me &rarr;</a></p>

## The structure

The repositories form a tree, and each node holds what the repositories below it share.

- The root, [lean4-netsci](https://github.com/formal-network-science/lean4-netsci), holds the library `NetworkScience` that every repository requires, the home of what the papers of several hubs use: graphs and their partitions into blocks, multigraphs, and the numbers of graphs with given degrees. It also holds the registry of the repositories, the conventions, the workflow, and the tools that check the collection and write its READMEs.
- The hubs branch from the root, in two kinds. A hub of methods gathers the methods for one task: [community detection](https://github.com/formal-network-science/lean4-netsci-community-detection) or [network generation](https://github.com/formal-network-science/lean4-netsci-network-generation). A hub of theory gathers the general results that the methods rest on: [graph theory](https://github.com/formal-network-science/lean4-netsci-graph-theory), [random graphs](https://github.com/formal-network-science/lean4-netsci-random-graphs), [spectral graph theory](https://github.com/formal-network-science/lean4-netsci-spectral) and [the statistics of networks](https://github.com/formal-network-science/lean4-netsci-statistics). Each hub holds a library for what its papers share, and a catalog of the papers to formalize, sorted into families, whose checklist is in the hub's README.
- The papers are the tips. Each paper has a repository of its own under its hub, with the paper's library, the audit report, and the files of an entry of the [Palomar registry](https://palomar-registry.org): a Challenge with the statements, which imports only Mathlib, and the Solution that proves them. Papers on one model can share a repository: the papers on the stochastic block model, from the first steps of Holland, Laskey and Leinhardt to Peixoto's Bayesian inference and the connectivity of the communities it finds, share [lean4-sbm](https://github.com/formal-network-science/lean4-sbm).

A definition or a result lives at the lowest node above every repository that uses it: in a paper's repository when only that paper uses it, in a hub's library when several of its papers do, and in the root when papers of several hubs do. Each repository requires the libraries above it at fixed commits, the same for the whole collection, so every formalization keeps building while the libraries grow.

The [catalogue](https://formal-network-science.vltanh.me/) reads the hubs' catalogs and shows every method, model and theorem in them along time, with the citations between them, the institutions of their authors, and the open questions the papers pose. The questions, with the later works that settle or advance them, are collected in [network-science-open-questions](https://github.com/vltanh/network-science-open-questions).

## Verification

Lean's kernel checks every proof, and each repository's CI checks on every commit that its declarations depend only on Lean's standard axioms. No result of the literature is assumed.

## What's next

The catalogs list the papers to formalize, from modularity and the stochastic block model to the thresholds of community recovery. The first are the papers on the stochastic block model, in lean4-sbm. Results that papers of several hubs use move up into the shared libraries.

## Contributors

Claude Opus 5.5, in Claude Code and with sub-agents, built the collection from my lists of papers in December 2026: the repositories and their tools, the hubs and their catalogs, with the citations checked against Crossref, the library of the papers with the readings of their authors' affiliations and of the questions they pose, and the catalogue page, adapted from [Formal Phylogenetics](/projects/formal-phylogenetics/), with its figure. The formalizations follow my skill for formalizing papers, [formalize-math-paper](/projects/formalize-math-paper/). I chose the papers and directed the work.
