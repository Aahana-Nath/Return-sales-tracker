// "Ads after returns" screen: the ad list and the rank-by toggle. The ads array is shared with roas.js, which fills in net ROAS and decisions.
var ads=[
 {n:'Riya: “What’s in my bag” (UGC)',m:5.0,r:'34%',net:2.4,c:'Petite creator, small laptop; tickets say “mine doesn’t fit like that”',d:'Rework',k:'t-warn'},
 {n:'Carousel: “Fits up to 16-inch”',m:4.5,r:'33%',net:2.2,c:'Claim above the 15.6-inch spec',d:'Fix copy, then scale',k:'t-warn'},
 {n:'Ananya: Dusty Rose reel',m:4.1,r:'42%',net:1.7,c:'Filtered colour; “looks more brown”',d:'Pause',k:'t-bad'},
 {n:'Studio static: Black, size compare',m:2.4,r:'10%',net:2.1,c:'Matches product',d:'Scale',k:'t-good'},
 {n:'Commuter 28L: real laptop demo',m:3.4,r:'16%',net:0,c:'Shows the real laptop size',d:'',k:''},
 {n:'Voyager 40L: weekend trip',m:3.1,r:'26%',net:0,c:'Not yet checked against the spec',d:'',k:''},
 {n:'Sage Green: unboxing reel',m:3.8,r:'30%',net:0,c:'Colour looks more grey in person (tickets)',d:'',k:''},
 {n:'Advantage+ catalogue (static)',m:1.7,r:'22%',net:0,c:'Broad audience; no creative check',d:'',k:''}
];
var byNet=false,tb=document.getElementById('rows');
function draw(){
 var a=ads.slice().sort(function(x,y){return byNet?y.net-x.net:y.m-x.m});
 tb.innerHTML=a.map(function(x){
  return '<tr><td>'+x.n+'</td><td>'+x.m.toFixed(1)+'x</td><td>'+x.r+'</td><td class="net">'+x.net.toFixed(1)+'x</td><td>'+x.c+'</td><td><span class="tag '+x.k+'">'+x.d+'</span></td></tr>';
 }).join('');
}
document.getElementById('rank').addEventListener('click',function(){
 byNet=!byNet;this.textContent=byNet?'Rank by Meta ROAS':'Rank by net ROAS';this.classList.toggle('done',byNet);draw();
});
draw();
