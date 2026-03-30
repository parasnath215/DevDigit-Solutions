"use strict";exports.id=641,exports.ids=[641],exports.modules={5566:(t,e,i)=>{i.d(e,{$:()=>r});var s=i(326);function r(){let t=new Date().getFullYear();return s.jsx("footer",{className:"relative mt-8 border-t border-gray-800 bg-gray-900/95",children:(0,s.jsxs)("div",{className:"max-w-7xl mx-auto px-4 py-12 lg:py-16",children:[(0,s.jsxs)("div",{className:"grid grid-cols-2 md:grid-cols-5 gap-8 mb-12",children:[(0,s.jsxs)("div",{className:"col-span-2",children:[(0,s.jsxs)("div",{className:"flex items-center gap-2 mb-4",children:[s.jsx("div",{className:"w-10 h-10 rounded-lg bg-gradient-to-r from-blue-600 to-purple-600 flex items-center justify-center",children:s.jsx("span",{className:"text-white font-bold text-xl",children:"DV"})}),(0,s.jsxs)("div",{children:[s.jsx("h2",{className:"text-xl font-bold text-white",children:"Dev Digit Solutions"}),s.jsx("p",{className:"text-xs text-blue-400",children:"Digital Innovation Hub"})]})]}),s.jsx("p",{className:"text-gray-400 text-sm mb-4 leading-relaxed",children:"Crafting innovative digital solutions that transform ideas into reality. Empowering businesses with cutting-edge technology and creative excellence."})]}),Object.entries({Platform:[{name:"Features",href:"#"},{name:"Pricing",href:"#"},{name:"Documentation",href:"#"}],Company:[{name:"About",href:"#"},{name:"Careers",href:"#"},{name:"Contact",href:"#"}],Resources:[{name:"Blog",href:"#"},{name:"Community",href:"#"},{name:"Support",href:"#"}]}).map(([t,e])=>(0,s.jsxs)("div",{className:"col-span-1",children:[s.jsx("h3",{className:"font-semibold text-white mb-3 text-sm uppercase tracking-wider",children:t}),s.jsx("ul",{className:"space-y-2",children:e.map(t=>s.jsx("li",{children:s.jsx("a",{href:t.href,className:"text-gray-400 hover:text-blue-400 text-sm transition-colors inline-block",children:t.name})},t.name))})]},t))]}),s.jsx("div",{className:"h-px bg-gray-800 my-8"}),(0,s.jsxs)("div",{className:"flex flex-col md:flex-row justify-between items-center gap-4",children:[(0,s.jsxs)("p",{className:"text-gray-500 text-sm",children:["\xa9 ",t," Dev Digit Solutions. All rights reserved."]}),s.jsx("div",{className:"flex items-center gap-3",children:[{name:"Twitter",icon:"\uD83D\uDC26"},{name:"GitHub",icon:"\uD83D\uDC19"},{name:"LinkedIn",icon:"\uD83D\uDD17"}].map(t=>s.jsx("a",{href:"#",className:"w-8 h-8 rounded-lg bg-gray-800 hover:bg-gray-700 flex items-center justify-center text-gray-400 hover:text-blue-400 transition-all duration-200",children:s.jsx("span",{className:"text-sm",children:t.icon})},t.name))})]})]})})}},3886:(t,e,i)=>{i.d(e,{Z:()=>P});var s=i(326),r=i(7577),a=i(4338),o=i(6363),n=i(9050),c=i(5993);let l=`#version 300 es

uniform mat4 uWorldMatrix;
uniform mat4 uViewMatrix;
uniform mat4 uProjectionMatrix;
uniform vec3 uCameraPosition;
uniform vec4 uRotationAxisVelocity;

in vec3 aModelPosition;
in vec3 aModelNormal;
in vec2 aModelUvs;
in mat4 aInstanceMatrix;

out vec2 vUvs;
out float vAlpha;
flat out int vInstanceId;

#define PI 3.141593

void main() {
    vec4 worldPosition = uWorldMatrix * aInstanceMatrix * vec4(aModelPosition, 1.);

    vec3 centerPos = (uWorldMatrix * aInstanceMatrix * vec4(0., 0., 0., 1.)).xyz;
    float radius = length(centerPos.xyz);

    if (gl_VertexID > 0) {
        vec3 rotationAxis = uRotationAxisVelocity.xyz;
        float rotationVelocity = min(.15, uRotationAxisVelocity.w * 15.);
        vec3 stretchDir = normalize(cross(centerPos, rotationAxis));
        vec3 relativeVertexPos = normalize(worldPosition.xyz - centerPos);
        float strength = dot(stretchDir, relativeVertexPos);
        float invAbsStrength = min(0., abs(strength) - 1.);
        strength = rotationVelocity * sign(strength) * abs(invAbsStrength * invAbsStrength * invAbsStrength + 1.);
        worldPosition.xyz += stretchDir * strength;
    }

    worldPosition.xyz = radius * normalize(worldPosition.xyz);

    gl_Position = uProjectionMatrix * uViewMatrix * worldPosition;

    vAlpha = smoothstep(0.5, 1., normalize(worldPosition.xyz).z) * .9 + .1;
    vUvs = aModelUvs;
    vInstanceId = gl_InstanceID;
}
`,h=`#version 300 es
precision highp float;

uniform sampler2D uTex;
uniform int uItemCount;
uniform int uAtlasSize;

out vec4 outColor;

in vec2 vUvs;
in float vAlpha;
flat in int vInstanceId;

void main() {
    int itemIndex = vInstanceId % uItemCount;
    int cellsPerRow = uAtlasSize;
    int cellX = itemIndex % cellsPerRow;
    int cellY = itemIndex / cellsPerRow;
    vec2 cellSize = vec2(1.0) / vec2(float(cellsPerRow));
    vec2 cellOffset = vec2(float(cellX), float(cellY)) * cellSize;

    ivec2 texSize = textureSize(uTex, 0);
    float imageAspect = float(texSize.x) / float(texSize.y);
    float containerAspect = 1.0;
    
    float scale = max(imageAspect / containerAspect, 
                     containerAspect / imageAspect);
    
    vec2 st = vec2(vUvs.x, 1.0 - vUvs.y);
    st = (st - 0.5) * scale + 0.5;
    
    st = clamp(st, 0.0, 1.0);
    st = st * cellSize + cellOffset;
    
    outColor = texture(uTex, st);
    outColor.a *= vAlpha;
}
`;class d{constructor(t,e,i){this.a=t,this.b=e,this.c=i}}class u{constructor(t,e,i){this.position=a.al(t,e,i),this.normal=a.Ue(),this.uv=o.Ue()}}class m{constructor(){this.vertices=[],this.faces=[]}addVertex(...t){for(let e=0;e<t.length;e+=3)this.vertices.push(new u(t[e],t[e+1],t[e+2]));return this}addFace(...t){for(let e=0;e<t.length;e+=3)this.faces.push(new d(t[e],t[e+1],t[e+2]));return this}get lastVertex(){return this.vertices[this.vertices.length-1]}subdivide(t=1){let e={},i=this.faces;for(let s=0;s<t;++s){let t=Array(4*i.length);i.forEach((i,s)=>{let r=this.getMidPoint(i.a,i.b,e),a=this.getMidPoint(i.b,i.c,e),o=this.getMidPoint(i.c,i.a,e),n=4*s;t[n+0]=new d(i.a,r,o),t[n+1]=new d(i.b,a,r),t[n+2]=new d(i.c,o,a),t[n+3]=new d(r,a,o)}),i=t}return this.faces=i,this}spherize(t=1){return this.vertices.forEach(e=>{a.Fv(e.normal,e.position),a.bA(e.position,e.normal,t)}),this}get data(){return{vertices:this.vertexData,indices:this.indexData,normals:this.normalData,uvs:this.uvData}}get vertexData(){return new Float32Array(this.vertices.flatMap(t=>Array.from(t.position)))}get normalData(){return new Float32Array(this.vertices.flatMap(t=>Array.from(t.normal)))}get uvData(){return new Float32Array(this.vertices.flatMap(t=>Array.from(t.uv)))}get indexData(){return new Uint16Array(this.faces.flatMap(t=>[t.a,t.b,t.c]))}getMidPoint(t,e,i){let s=t<e?`k_${e}_${t}`:`k_${t}_${e}`;if(Object.prototype.hasOwnProperty.call(i,s))return i[s];let r=this.vertices[t].position,a=this.vertices[e].position,o=this.vertices.length;return i[s]=o,this.addVertex((r[0]+a[0])*.5,(r[1]+a[1])*.5,(r[2]+a[2])*.5),o}}class f extends m{constructor(){super();let t=.5*Math.sqrt(5)+.5;this.addVertex(-1,t,0,1,t,0,-1,-t,0,1,-t,0,0,-1,t,0,1,t,0,-1,-t,0,1,-t,t,0,-1,t,0,1,-t,0,-1,-t,0,1).addFace(0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1)}}class x extends m{constructor(t=4,e=1){super();let i=Math.max(4,t),s=2*Math.PI/i;this.addVertex(0,0,0),this.lastVertex.uv[0]=.5,this.lastVertex.uv[1]=.5;for(let t=0;t<i;++t){let i=Math.cos(s*t),r=Math.sin(s*t);this.addVertex(e*i,e*r,0),this.lastVertex.uv[0]=.5*i+.5,this.lastVertex.uv[1]=.5*r+.5,t>0&&this.addFace(0,t,t+1)}this.addFace(0,i,1)}}function v(t,e,i){let s=t.createBuffer();if(!s)throw Error("Failed to create WebGL buffer.");return t.bindBuffer(t.ARRAY_BUFFER,s),t.bufferData(t.ARRAY_BUFFER,e,i),t.bindBuffer(t.ARRAY_BUFFER,null),s}class g{constructor(t,e){this.isPointerDown=!1,this.orientation=n.Ue(),this.pointerRotation=n.Ue(),this.rotationVelocity=0,this.rotationAxis=a.al(1,0,0),this.snapDirection=a.al(0,0,-1),this.snapTargetDirection=null,this.pointerPos=o.Ue(),this.previousPointerPos=o.Ue(),this._rotationVelocity=0,this._combinedQuat=n.Ue(),this.EPSILON=.1,this.IDENTITY_QUAT=n.Ue(),this.canvas=t,this.updateCallback=e||(()=>void 0),t.addEventListener("pointerdown",t=>{o.t8(this.pointerPos,t.clientX,t.clientY),o.JG(this.previousPointerPos,this.pointerPos),this.isPointerDown=!0}),t.addEventListener("pointerup",()=>{this.isPointerDown=!1}),t.addEventListener("pointerleave",()=>{this.isPointerDown=!1}),t.addEventListener("pointermove",t=>{this.isPointerDown&&o.t8(this.pointerPos,t.clientX,t.clientY)}),t.style.touchAction="none"}update(t,e=16){let i=t/e+1e-5,s=i,r=n.Ue();if(this.isPointerDown){let t=.3*i,e=o.lu(o.Ue(),this.pointerPos,this.previousPointerPos);if(o.bA(e,e,t),o.x9(e)>this.EPSILON){o.IH(e,this.previousPointerPos,e);let t=this.project(e),r=this.project(this.previousPointerPos),n=a.Fv(a.Ue(),t),c=a.Fv(a.Ue(),r);o.JG(this.previousPointerPos,e),s*=5/i,this.quatFromVectors(n,c,this.pointerRotation,s)}else n.ZA(this.pointerRotation,this.pointerRotation,this.IDENTITY_QUAT,t)}else if(n.ZA(this.pointerRotation,this.pointerRotation,this.IDENTITY_QUAT,.1*i),this.snapTargetDirection){let t=this.snapTargetDirection,e=this.snapDirection;s*=.2*Math.max(.1,1-10*a.bI(t,e)),this.quatFromVectors(t,e,r,s)}let c=n.Jp(n.Ue(),r,this.pointerRotation);this.orientation=n.Jp(n.Ue(),c,this.orientation),n.Fv(this.orientation,this.orientation),n.ZA(this._combinedQuat,this._combinedQuat,c,.8*i),n.Fv(this._combinedQuat,this._combinedQuat);let l=2*Math.acos(this._combinedQuat[3]),h=Math.sin(l/2),d=0;h>1e-6&&(d=l/(2*Math.PI),this.rotationAxis[0]=this._combinedQuat[0]/h,this.rotationAxis[1]=this._combinedQuat[1]/h,this.rotationAxis[2]=this._combinedQuat[2]/h),this._rotationVelocity+=(d-this._rotationVelocity)*(.5*i),this.rotationVelocity=this._rotationVelocity/i,this.updateCallback(t)}quatFromVectors(t,e,i,s=1){let r=a.kC(a.Ue(),t,e);a.Fv(r,r);let o=Math.acos(Math.max(-1,Math.min(1,a.AK(t,e))))*s;return n.yY(i,r,o),{q:i,axis:r,angle:o}}project(t){let e=this.canvas.clientWidth,i=this.canvas.clientHeight,s=Math.max(e,i)-1,r=(2*t[0]-e-1)/s,o=(2*t[1]-i-1)/s,n=0,c=r*r+o*o;return n=c<=2?Math.sqrt(4-c):4/Math.sqrt(c),a.al(-r,o,n)}}class p{constructor(t,e,i,s,r,n=1){this.canvas=t,this.items=e,this.onActiveItemChange=i,this.onMovementChange=s,this.gl=null,this.discProgram=null,this.discVAO=null,this.worldMatrix=c.Ue(),this.tex=null,this.viewportSize=o.Ue(),this.drawBufferSize=o.Ue(),this.instancePositions=[],this.DISC_INSTANCE_COUNT=0,this.atlasSize=1,this._time=0,this._deltaTime=0,this._deltaFrames=0,this._frames=0,this.movementActive=!1,this.TARGET_FRAME_DURATION=1e3/60,this.SPHERE_RADIUS=2,this.camera={matrix:c.Ue(),near:.1,far:40,fov:Math.PI/4,aspect:1,position:a.al(0,0,3),up:a.al(0,1,0),matrices:{view:c.Ue(),projection:c.Ue(),inversProjection:c.Ue()}},this.smoothRotationVelocity=0,this.scaleFactor=1,this.scaleFactor=n,this.camera.position[2]=3*n,this.init(r)}resize(){let t=function(t){let e=Math.min(2,window.devicePixelRatio||1),i=Math.round(t.clientWidth*e),s=Math.round(t.clientHeight*e),r=t.width!==i||t.height!==s;return r&&(t.width=i,t.height=s),r}(this.canvas);this.gl&&(t&&this.gl.viewport(0,0,this.gl.drawingBufferWidth,this.gl.drawingBufferHeight),this.updateProjectionMatrix())}run(t=0){this._deltaTime=Math.min(32,t-this._time),this._time=t,this._deltaFrames=this._deltaTime/this.TARGET_FRAME_DURATION,this._frames+=this._deltaFrames,this.animate(this._deltaTime),this.render(),requestAnimationFrame(t=>this.run(t))}init(t){let e=this.canvas.getContext("webgl2",{antialias:!0,alpha:!1});if(!e)throw Error("No WebGL 2 context!");this.gl=e,o.t8(this.viewportSize,this.canvas.clientWidth,this.canvas.clientHeight),o.d9(this.drawBufferSize),this.discProgram=function(t,e,i,s){let r=t.createProgram();if(!r)return null;if([t.VERTEX_SHADER,t.FRAGMENT_SHADER].forEach((i,s)=>{let a=function(t,e,i){let s=t.createShader(e);return s?(t.shaderSource(s,i),t.compileShader(s),t.getShaderParameter(s,t.COMPILE_STATUS))?s:(console.error(t.getShaderInfoLog(s)),t.deleteShader(s),null):null}(t,i,e[s]);a&&t.attachShader(r,a)}),s)for(let e in s)Object.prototype.hasOwnProperty.call(s,e)&&t.bindAttribLocation(r,s[e],e);return(t.linkProgram(r),t.getProgramParameter(r,t.LINK_STATUS))?r:(console.error(t.getProgramInfoLog(r)),t.deleteProgram(r),null)}(e,[l,h],0,{aModelPosition:0,aModelNormal:1,aModelUvs:2,aInstanceMatrix:3}),this.discLocations={aModelPosition:e.getAttribLocation(this.discProgram,"aModelPosition"),aModelUvs:e.getAttribLocation(this.discProgram,"aModelUvs"),aInstanceMatrix:e.getAttribLocation(this.discProgram,"aInstanceMatrix"),uWorldMatrix:e.getUniformLocation(this.discProgram,"uWorldMatrix"),uViewMatrix:e.getUniformLocation(this.discProgram,"uViewMatrix"),uProjectionMatrix:e.getUniformLocation(this.discProgram,"uProjectionMatrix"),uCameraPosition:e.getUniformLocation(this.discProgram,"uCameraPosition"),uScaleFactor:e.getUniformLocation(this.discProgram,"uScaleFactor"),uRotationAxisVelocity:e.getUniformLocation(this.discProgram,"uRotationAxisVelocity"),uTex:e.getUniformLocation(this.discProgram,"uTex"),uFrames:e.getUniformLocation(this.discProgram,"uFrames"),uItemCount:e.getUniformLocation(this.discProgram,"uItemCount"),uAtlasSize:e.getUniformLocation(this.discProgram,"uAtlasSize")},this.discGeo=new x(56,1),this.discBuffers=this.discGeo.data,this.discVAO=function(t,e,i){let s=t.createVertexArray();if(!s)return null;for(let[i,r,a]of(t.bindVertexArray(s),e))-1!==r&&(t.bindBuffer(t.ARRAY_BUFFER,i),t.enableVertexAttribArray(r),t.vertexAttribPointer(r,a,t.FLOAT,!1,0,0));if(i){let e=t.createBuffer();e&&(t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e),t.bufferData(t.ELEMENT_ARRAY_BUFFER,i,t.STATIC_DRAW))}return t.bindVertexArray(null),s}(e,[[v(e,this.discBuffers.vertices,e.STATIC_DRAW),this.discLocations.aModelPosition,3],[v(e,this.discBuffers.uvs,e.STATIC_DRAW),this.discLocations.aModelUvs,2]],this.discBuffers.indices),this.icoGeo=new f,this.icoGeo.subdivide(1).spherize(this.SPHERE_RADIUS),this.instancePositions=this.icoGeo.vertices.map(t=>t.position),this.DISC_INSTANCE_COUNT=this.icoGeo.vertices.length,this.initDiscInstances(this.DISC_INSTANCE_COUNT),this.initTexture(),this.control=new g(this.canvas,t=>this.onControlUpdate(t)),this.updateCameraMatrix(),this.updateProjectionMatrix(),this.resize(),t&&t(this)}initTexture(){if(!this.gl)return;let t=this.gl;this.tex=function(t,e,i,s,r){let a=t.createTexture();if(!a)throw Error("Failed to create WebGL texture.");return t.bindTexture(t.TEXTURE_2D,a),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,s),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,r),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,e),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,i),a}(t,t.LINEAR,t.LINEAR,t.CLAMP_TO_EDGE,t.CLAMP_TO_EDGE);let e=Math.max(1,this.items.length);this.atlasSize=Math.ceil(Math.sqrt(e));let i=document.createElement("canvas"),s=i.getContext("2d");i.width=512*this.atlasSize,i.height=512*this.atlasSize,Promise.all(this.items.map(t=>new Promise(e=>{let i=new Image;i.crossOrigin="anonymous",i.onload=()=>e(i),i.src=t.image}))).then(e=>{e.forEach((t,e)=>{let i=e%this.atlasSize*512,r=512*Math.floor(e/this.atlasSize);s.drawImage(t,i,r,512,512)}),t.bindTexture(t.TEXTURE_2D,this.tex),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,i),t.generateMipmap(t.TEXTURE_2D)})}initDiscInstances(t){if(!this.gl||!this.discVAO)return;let e=this.gl,i=new Float32Array(16*t),s=[];for(let e=0;e<t;++e){let t=new Float32Array(i.buffer,64*e,16);c.yR(t),s.push(t)}this.discInstances={matricesArray:i,matrices:s,buffer:e.createBuffer()},e.bindVertexArray(this.discVAO),e.bindBuffer(e.ARRAY_BUFFER,this.discInstances.buffer),e.bufferData(e.ARRAY_BUFFER,this.discInstances.matricesArray.byteLength,e.DYNAMIC_DRAW);for(let t=0;t<4;++t){let i=this.discLocations.aInstanceMatrix+t;e.enableVertexAttribArray(i),e.vertexAttribPointer(i,4,e.FLOAT,!1,64,16*t),e.vertexAttribDivisor(i,1)}e.bindBuffer(e.ARRAY_BUFFER,null),e.bindVertexArray(null)}animate(t){this.gl&&(this.control.update(t,this.TARGET_FRAME_DURATION),this.instancePositions.map(t=>a.VC(a.Ue(),t,this.control.orientation)).forEach((t,e)=>{let i=(Math.abs(t[2])/this.SPHERE_RADIUS*.6+.4)*.25,s=c.Ue();c.Jp(s,s,c.vc(c.Ue(),a.tk(a.Ue(),t))),c.Jp(s,s,c.ji(c.Ue(),[0,0,0],t,[0,1,0])),c.Jp(s,s,c.xJ(c.Ue(),[i,i,i])),c.Jp(s,s,c.vc(c.Ue(),[0,0,-this.SPHERE_RADIUS])),c.JG(this.discInstances.matrices[e],s)}),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,this.discInstances.buffer),this.gl.bufferSubData(this.gl.ARRAY_BUFFER,0,this.discInstances.matricesArray),this.gl.bindBuffer(this.gl.ARRAY_BUFFER,null),this.smoothRotationVelocity=this.control.rotationVelocity)}render(){if(!this.gl||!this.discProgram)return;let t=this.gl;t.useProgram(this.discProgram),t.enable(t.CULL_FACE),t.enable(t.DEPTH_TEST),t.clearColor(.95,.95,.95,1),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniformMatrix4fv(this.discLocations.uWorldMatrix,!1,this.worldMatrix),t.uniformMatrix4fv(this.discLocations.uViewMatrix,!1,this.camera.matrices.view),t.uniformMatrix4fv(this.discLocations.uProjectionMatrix,!1,this.camera.matrices.projection),t.uniform3f(this.discLocations.uCameraPosition,this.camera.position[0],this.camera.position[1],this.camera.position[2]),t.uniform4f(this.discLocations.uRotationAxisVelocity,this.control.rotationAxis[0],this.control.rotationAxis[1],this.control.rotationAxis[2],1.1*this.smoothRotationVelocity),t.uniform1i(this.discLocations.uItemCount,this.items.length),t.uniform1i(this.discLocations.uAtlasSize,this.atlasSize),t.uniform1f(this.discLocations.uFrames,this._frames),t.uniform1f(this.discLocations.uScaleFactor,this.scaleFactor),t.uniform1i(this.discLocations.uTex,0),t.activeTexture(t.TEXTURE0),t.bindTexture(t.TEXTURE_2D,this.tex),t.bindVertexArray(this.discVAO),t.drawElementsInstanced(t.TRIANGLES,this.discBuffers.indices.length,t.UNSIGNED_SHORT,0,this.DISC_INSTANCE_COUNT),t.bindVertexArray(null)}updateCameraMatrix(){c.ji(this.camera.matrix,this.camera.position,[0,0,0],this.camera.up),c.U_(this.camera.matrices.view,this.camera.matrix)}updateProjectionMatrix(){if(!this.gl)return;let t=this.gl.canvas;this.camera.aspect=t.clientWidth/t.clientHeight;let e=.35*this.SPHERE_RADIUS,i=this.camera.position[2];this.camera.aspect>1?this.camera.fov=2*Math.atan(e/i):this.camera.fov=2*Math.atan(e/this.camera.aspect/i),c.G3(this.camera.matrices.projection,this.camera.fov,this.camera.aspect,this.camera.near,this.camera.far),c.U_(this.camera.matrices.inversProjection,this.camera.matrices.projection)}onControlUpdate(t){let e=t/this.TARGET_FRAME_DURATION+1e-4,i=5/e,s=3*this.scaleFactor,r=this.control.isPointerDown||Math.abs(this.smoothRotationVelocity)>.01;if(r!==this.movementActive&&(this.movementActive=r,this.onMovementChange(r)),this.control.isPointerDown)s+=80*this.control.rotationVelocity+2.5,i=7/e;else{let t=this.findNearestVertexIndex(),e=t%Math.max(1,this.items.length);this.onActiveItemChange(e);let i=a.Fv(a.Ue(),this.getVertexWorldPosition(t));this.control.snapTargetDirection=i}this.camera.position[2]+=(s-this.camera.position[2])/i,this.updateCameraMatrix()}findNearestVertexIndex(){let t=this.control.snapDirection,e=n.Kx(n.Ue(),this.control.orientation),i=a.VC(a.Ue(),t,e),s=-1,r=0;for(let t=0;t<this.instancePositions.length;++t){let e=a.AK(i,this.instancePositions[t]);e>s&&(s=e,r=t)}return r}getVertexWorldPosition(t){let e=this.instancePositions[t];return a.VC(a.Ue(),e,this.control.orientation)}}let A=[{image:"https://picsum.photos/900/900?grayscale",link:"https://google.com/",title:"",description:""}],P=({items:t=[],scale:e=1})=>{let i=(0,r.useRef)(null),[a,o]=(0,r.useState)(null),[n,c]=(0,r.useState)(!1);return(0,r.useEffect)(()=>{let s=i.current,r=null;s&&(r=new p(s,t.length?t:A,e=>{if(!t.length)return;let i=e%t.length;o(t[i])},c,t=>t.run(),e));let a=()=>{r&&r.resize()};return window.addEventListener("resize",a),a(),()=>{window.removeEventListener("resize",a)}},[t,e]),(0,s.jsxs)("div",{className:"relative w-full h-full",children:[s.jsx("canvas",{id:"infinite-grid-menu-canvas",ref:i,className:"cursor-grab w-full h-full overflow-hidden relative outline-none active:cursor-grabbing"}),a&&(0,s.jsxs)(s.Fragment,{children:[s.jsx("h2",{className:`
          select-none
          absolute
          font-black
          text-white drop-shadow-[0_4px_20px_rgb(9, 9, 9)]
          [font-size:3rem]
          right-[50%]
          top-[55%]
          transform
          translate-x-1/2
          -translate-y-1/2
          transition-all
          ease-[cubic-bezier(0.25,0.1,0.25,1.0)]
          ${n?"opacity-0 pointer-events-none duration-[100ms]":"opacity-100 pointer-events-auto duration-[500ms]"}
        `,children:a.title}),s.jsx("p",{className:`
          select-none
          absolute
          max-w-[10ch]
          text-[1.5rem]
          top-1/2
          right-[1%]
          transition-all
          ease-[cubic-bezier(0.25,0.1,0.25,1.0)]
          ${n?"opacity-0 pointer-events-none duration-[100ms] translate-x-[-60%] -translate-y-1/2":"opacity-100 pointer-events-auto duration-[500ms] translate-x-[-90%] -translate-y-1/2"}
        `,children:a.description}),s.jsx("div",{onClick:()=>{a?.link&&(a.link.startsWith("http")?window.open(a.link,"_blank"):console.log("Internal route:",a.link))},className:`
          absolute
          left-1/2
          z-10
          w-[60px]
          h-[60px]
          grid
          place-items-center
          bg-[#00ffff]
          border-[5px]
          border-black
          rounded-full
          cursor-pointer
          transition-all
          ease-[cubic-bezier(0.25,0.1,0.25,1.0)]
          ${n?"bottom-[-80px] opacity-0 pointer-events-none duration-[100ms] scale-0 -translate-x-1/2":"bottom-[3.8em] opacity-100 pointer-events-auto duration-[500ms] scale-100 -translate-x-1/2"}
        `,children:s.jsx("p",{className:"select-none relative text-[#060010] top-[2px] text-[26px]",children:"↗"})})]})]})}}};