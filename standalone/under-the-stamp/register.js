// Coordinates (x,y) are on the clockwise-rotated card, beginning at (390,1055)
// on the source. The stamp curls at the upper left and stretches near its foot.
// Local displacements were measured against repeated blue strokes.
const knotsX=[35,107,179,250,323,395], knotsY=[25,81,137,193,249,305,333]
const deltaX=[
[5,8,7,6,9,13],
[2,3,2,4,6,11],
[1,1,1,2,3,6],
[0,-2,-2,0,1,3],
[-2,-3,-4,-4,-2,0],
[-4,-5,-5,-6,-5,-5],
[-4,-5,-6,-6,-6,-6]
];
const deltaY=[
[7,4,4,8,6,3],
[8,8,7,7,6,5],
[6,8,6,6,6,7],
[4,5,5,4,7,8],
[1,4,6,7,10,11],
[0,3,6,8,10,10],
[-1,3,6,8,10,9]
]
function interval(x,arr){
  let k=0
  while(k<arr.length-2&&arr[k+1]<x)k++
  return [k,(x-arr[k])/(arr[k+1]-arr[k])]
}
function stampAt(x,y){
  const [i,tx]=interval(x,knotsX),[j,ty]=interval(y,knotsY)
  const blend=a=>(1-ty)*((1-tx)*a[j][i]+tx*a[j][i+1])+ty*((1-tx)*a[j+1][i]+tx*a[j+1][i+1])
  return [(.87+.00019*y)*x+18+.037*(y-142)+blend(deltaX),
    (.83+.00011*y)*y+23+(x-200)*(.016-.00013*y)+blend(deltaY)]
}
