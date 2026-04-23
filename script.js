const products = [
{name:"Mirror Frames",price:2000,img:"images/mirrorframes.jpg",desc:"Beautiful mirror frames."},
{name:"Magic Mirror Frames",price:2000,img:"images/magicmirror.jpg",desc:"Magic changing frames."},
{name:"White Mug",price:799,img:"images/whitemug.jpg",desc:"Classic white mug."},
{name:"Colour Mugs",price:1099,img:"images/colormug.jpg",desc:"Colorful mugs."},
{name:"Heart Handle Mugs",price:1199,img:"images/heartmug.jpg",desc:"Heart handle mug."},
{name:"Magic Mugs",price:1199,img:"images/magicmug.jpg",desc:"Magic heat mugs."},
{name:"White Shirts",price:799,img:"images/whiteshirt.jpg",desc:"Simple white shirt."},
{name:"Colour Shirts",price:1499,img:"images/colorshirt.jpg",desc:"Stylish shirts."},
{name:"Flyers (100)",price:699,img:"images/flyers.jpg",desc:"Business flyers."},
{name:"Visiting Cards (50)",price:1999,img:"images/visitingcard.jpg",desc:"Premium cards."},
{name:"Canvas Prints",price:1399,img:"images/canvas.jpg",desc:"Photo canvas print."},
{name:"Framed Canvas",price:1599,img:"images/framedcanvas.jpg",desc:"Framed art."},
{name:"Birthday Cards",price:499,img:"images/birthdaycard.jpg",desc:"Greeting cards."},
{name:"Lunch Boxes",price:699,img:"images/lunchbox.jpg",desc:"Stylish lunch box."},
{name:"Water Bottles",price:899,img:"images/waterbottle.jpg",desc:"Daily bottle."},
{name:"Temperature Bottles",price:1499,img:"images/tempbottle.jpg",desc:"Hot cold bottle."},
{name:"Wallets",price:1299,img:"images/wallet.jpg",desc:"Leather wallets."},
{name:"Keyrings",price:499,img:"images/keyring.jpg",desc:"Custom keyrings."},
{name:"Chains",price:499,img:"images/chain.jpg",desc:"Stylish chains."},
{name:"Rings",price:245,img:"images/ring.jpg",desc:"Affordable rings."},
{name:"Albums",price:999,img:"images/album.jpg",desc:"Photo albums."},
{name:"Printed Albums",price:9999,img:"images/printedalbum.jpg",desc:"Custom printed album."},
{name:"Cushions",price:749,img:"images/cushion.jpg",desc:"Soft cushions."},
{name:"Magic Cushions",price:999,img:"images/magiccushion.jpg",desc:"Magic design cushions."},
{name:"Phone Covers",price:999,img:"images/phonecover.jpg",desc:"Custom covers."},
{name:"Small Frames",price:899,img:"images/smallframe.jpg",desc:"Mini frames."},
{name:"LED Frame",price:2499,img:"images/ledframe.jpg",desc:"Glowing LED frame."}
];

let box = document.getElementById("products");

products.forEach(p=>{
box.innerHTML += `
<div class="card">
<img src="${p.img}">
<div class="card-body">
<h3>${p.name}</h3>
<div class="price">₹${p.price}</div>
<div class="desc">${p.desc}</div>
<button>Add to Cart</button>
</div>
</div>
`;
});