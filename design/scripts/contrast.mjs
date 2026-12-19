const pairs = [
  ['#272521','#F8F6F0','charcoal on paper'],
  ['#4F4B43','#F8F6F0','ink-soft on paper'],
  ['#625C52','#F8F6F0','muted on paper'],
  ['#954323','#F8F6F0','copper on paper'],
  ['#76351B','#F8F6F0','copper-dark on paper'],
  ['#954323','#F1EDE4','copper on paper-2'],
  ['#272521','#F1EDE4','charcoal on paper-2'],
  ['#C56A45','#272521','copper-light on charcoal'],
  ['#FBF6E9','#082F2C','parchment on petrol'],
  ['#B9CEC7','#082F2C','cambium muted on petrol'],
  ['#F5BC56','#082F2C','gold on petrol'],
  ['#95600B','#FBF6E9','brass on parchment'],
  ['#3D5A55','#FBF6E9','cambium muted on parchment'],
  ['#082F2C','#FBF6E9','petrol on parchment'],
];
function lum(hex){const c=hex.match(/\w\w/g).map(x=>parseInt(x,16)/255).map(v=>v<=0.03928?v/12.92:((v+0.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function cr(a,b){const [x,y]=[lum(a),lum(b)].sort((p,q)=>q-p);return ((x+.05)/(y+.05)).toFixed(2)}
for(const [fg,bg,label] of pairs) console.log(label,fg,bg,cr(fg,bg));
