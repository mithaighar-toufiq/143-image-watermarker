
"use strict";
var $=function(id){return document.getElementById(id)};
var KEY="tousi143",img=null,imgName="watermarked",position="br";
var POSITIONS=[["tl","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(-45 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"],["tc","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(0 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"],["tr","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(45 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"],["ml","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(-90 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"],["mc","<svg width='16' height='16' viewBox='0 0 24 24' fill='currentColor' aria-hidden='true'><circle cx='12' cy='12' r='5'/></svg>"],["mr","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(90 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"],["bl","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(-135 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"],["bc","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(180 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"],["br","<svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' transform='rotate(135 12 12)'><path d='M12 20V5M5.5 11.5L12 5l6.5 6.5'/></svg>"]];
function validateImageFile(f){if(!f)return"No file selected.";
 if(!/^image\/(png|jpeg|webp|gif)$/.test(f.type||""))return"“"+f.name+"” is not a supported image (use PNG, JPG, WebP or GIF).";
 if(f.size>12*1024*1024)return"“"+f.name+"” is over the 12 MB limit.";
 if(f.size===0)return"That file is empty.";return null}
function anchor(pos,W,H,pad){var x=pos.charAt(1)==="l"?pad:pos.charAt(1)==="r"?W-pad:W/2;
 var y=pos.charAt(0)==="t"?pad:pos.charAt(0)==="b"?H-pad:H/2;
 return{x:x,y:y,align:pos.charAt(1)==="l"?"left":pos.charAt(1)==="r"?"right":"center",
  baseline:pos.charAt(0)==="t"?"top":pos.charAt(0)==="b"?"bottom":"middle"}}
function msg(t,cls){var m=$("msg");m.textContent=t;m.className="msg "+(cls||"")}
function settings(){return{mode:$("mode").value,text:$("wmText").value,opacity:+$("opacity").value,
 color:$("color").value,size:+$("size").value,rotation:+$("rotation").value,tile:$("tile").checked,position:position}}
function saveSettings(){try{localStorage.setItem(KEY,JSON.stringify(settings()))}catch(e){}}
function drawWatermark(ctx,W,H,s){var fontPx=Math.max(12,Math.round(W*s.size/100));
 ctx.save();ctx.globalAlpha=s.opacity/100;ctx.fillStyle=s.color;ctx.strokeStyle=s.color;
 ctx.font="700 "+fontPx+"px Arial, sans-serif";
 function stamp(x,y,align,baseline){ctx.save();ctx.translate(x,y);ctx.rotate(s.rotation*Math.PI/180);
  ctx.textAlign=align;ctx.textBaseline=baseline;
  if(s.mode==="badge"){var r=fontPx*0.95;var cx=align==="left"?r:align==="right"?-r:0;
   var cy=baseline==="top"?r:baseline==="bottom"?-r:0;
   ctx.lineWidth=Math.max(2,fontPx/9);ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke();
   ctx.font="700 "+Math.round(fontPx*0.62)+"px Arial, sans-serif";
   ctx.textAlign="center";ctx.textBaseline="middle";
   ctx.fillText((s.text||"WM").slice(0,14),cx,cy)}
  else{ctx.shadowColor="rgba(0,0,0,.45)";ctx.shadowBlur=Math.max(2,fontPx/8);
   ctx.fillText(s.text||"",0,0)}
  ctx.restore()}
 if(s.tile){var stepX=Math.max(180,W/3),stepY=Math.max(140,H/3);
  for(var y=stepY/2;y<H+stepY;y+=stepY)for(var x=stepX/2;x<W+stepX;x+=stepX)
   stamp(x,y,"center","middle")}
 else{var a=anchor(s.position,W,H,Math.round(W*0.03)+fontPx/2);
  stamp(a.x,a.y,a.align,a.baseline)}
 ctx.restore()}
function render(){if(!img)return;var cv=$("cv"),ctx=cv.getContext("2d");
 cv.width=img.width;cv.height=img.height;
 ctx.drawImage(img,0,0);drawWatermark(ctx,cv.width,cv.height,settings());
 $("opVal").textContent=$("opacity").value+"%";$("szVal").textContent=$("size").value+"%";
 $("rotVal").textContent=$("rotation").value+"°";saveSettings()}
function setImage(image,name,info){img=image;imgName=name;
 $("emptyState").style.display="none";$("cv").style.display="block";$("dlBtn").disabled=false;
 $("imgInfo").textContent=info+" · "+image.width+"×"+image.height+" px";
 render();msg("Image ready. Adjust the watermark, then download.","good")}
$("file").addEventListener("change",function(){var f=this.files&&this.files[0];
 var err=validateImageFile(f);if(err){msg(err,"bad");return}
 var rd=new FileReader();
 rd.onload=function(){var im=new Image();
  im.onload=function(){setImage(im,f.name.replace(/\.[^.]+$/,""),"Uploaded: "+f.name)};
  im.onerror=function(){msg("That image could not be decoded. Try another file.","bad")};
  im.src=rd.result};
 rd.onerror=function(){msg("Could not read that file.","bad")};
 rd.readAsDataURL(f)});
$("sampleBtn").addEventListener("click",function(){
 var c=document.createElement("canvas");c.width=1100;c.height=720;var x=c.getContext("2d");
 var g=x.createLinearGradient(0,0,0,720);g.addColorStop(0,"#f7c873");g.addColorStop(.55,"#e07a3f");g.addColorStop(1,"#7a3b2e");
 x.fillStyle=g;x.fillRect(0,0,1100,720);
 x.fillStyle="#fff3d6";x.beginPath();x.arc(820,180,85,0,Math.PI*2);x.fill();
 x.fillStyle="#4a2c33";x.beginPath();x.moveTo(0,720);x.lineTo(300,380);x.lineTo(560,720);x.closePath();x.fill();
 x.fillStyle="#33222b";x.beginPath();x.moveTo(380,720);x.lineTo(760,320);x.lineTo(1100,720);x.closePath();x.fill();
 x.fillStyle="rgba(255,255,255,.9)";x.font="700 44px Georgia,serif";x.fillText("Sample Landscape",60,110);
 x.font="24px Arial";x.fillText("Generated in your browser — no photo was downloaded.",60,150);
 var im=new Image();im.onload=function(){setImage(im,"sample-landscape","Generated sample image")};
 im.src=c.toDataURL("image/png")});
$("posGrid").innerHTML=POSITIONS.map(function(p){
 return '<button data-pos="'+p[0]+'" title="'+p[0]+'">'+p[1]+"</button>"}).join("");
function paintPos(){Array.prototype.forEach.call($("posGrid").children||[],function(b){
 b.classList.toggle("on",b.getAttribute("data-pos")===position)})}
$("posGrid").addEventListener("click",function(ev){var b=ev.target&&ev.target.closest?ev.target.closest("[data-pos]"):null;
 if(!b)return;position=b.getAttribute("data-pos");paintPos();render()});
["mode","wmText","opacity","color","size","rotation","tile"].forEach(function(id){
 $(id).addEventListener("input",render);$(id).addEventListener("change",render)});
$("dlBtn").addEventListener("click",function(){if(!img){msg("Load an image first.","bad");return}
 if(!$("wmText").value.trim()){msg("Watermark text is empty — type something first.","bad");return}
 render();var a=document.createElement("a");
 a.href=$("cv").toDataURL("image/png");a.download=imgName+"-watermarked.png";a.click();
 msg("Downloaded "+imgName+"-watermarked.png","good")});
try{var s=JSON.parse(localStorage.getItem(KEY)||"null");
 if(s){$("mode").value=s.mode||"text";$("wmText").value=s.text||$("wmText").value;
  $("opacity").value=s.opacity||55;$("color").value=s.color||"#ffffff";
  $("size").value=s.size||6;$("rotation").value=(s.rotation===undefined?-18:s.rotation);
  $("tile").checked=!!s.tile;position=s.position||"br"}}catch(e){}
paintPos();
window.APP={validateImageFile:validateImageFile,anchor:anchor,drawWatermark:drawWatermark,settings:settings};
