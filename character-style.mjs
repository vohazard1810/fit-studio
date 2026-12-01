import * as T from './vendor/three.module.min.js';

// Shape only the surface around the existing bind skeleton; joint lengths stay fixed.
export function refineCharacter(root){
  root.updateMatrixWorld(true);
  const segments=[];
  for(const side of ['l','r'])for(const [a,b,scale] of [['upperarm','lowerarm',.86],['lowerarm','hand',.86],['thigh','calf',.93],['calf','foot',.91]]){
    const start=root.getObjectByName(a+'_'+side).getWorldPosition(new T.Vector3()),end=root.getObjectByName(b+'_'+side).getWorldPosition(new T.Vector3());
    segments.push({start,end,scale,arm:a.includes('arm')});
  }
  root.traverse(mesh=>{
    if(!mesh.isMesh)return;
    const material=new T.MeshStandardMaterial({color:'#ffffff',roughness:.88,metalness:0});
    if(mesh.name==='Eyes'||mesh.name==='Eyebrows'){material.color.set('#344649');mesh.material=material;return;}
    const geometry=mesh.geometry.clone(),pos=geometry.attributes.position,colors=new Float32Array(pos.count*3),color=new T.Color(),point=new T.Vector3();
    for(let i=0;i<pos.count;i++){
      point.fromBufferAttribute(pos,i);const original=point.clone(),x=Math.abs(point.x),y=point.y;
      // T-pose regions fade at the shoulder, wrist, hip and ankle to avoid seams.
      const arm=T.MathUtils.smoothstep(x,.23,.34)*(1-T.MathUtils.smoothstep(x,.64,.73));
      const leg=T.MathUtils.smoothstep(y,.10,.20)*(1-T.MathUtils.smoothstep(y,.81,.96));
      const strength=y>1.2?arm:leg;
      if(strength>0){
        let closest=null,best=Infinity;
        for(const segment of segments){
          if(segment.arm!==(y>1.2))continue;
          const delta=segment.end.clone().sub(segment.start),t=T.MathUtils.clamp(original.clone().sub(segment.start).dot(delta)/delta.lengthSq(),0,1),axis=segment.start.clone().addScaledVector(delta,t),distance=axis.distanceToSquared(original);
          if(distance<best){best=distance;closest={axis,scale:segment.scale};}
        }
        point.copy(closest.axis).lerp(original,1-(1-closest.scale)*strength);pos.setXYZ(i,point.x,point.y,point.z);
      }
      // Continuous fitted sportswear gives the joints a quieter silhouette.
      let shade='#e3b18d';
      if(y<.105)shade='#33484b';
      else if(y<.93&&x<.31)shade='#344953';
      else if((y>.92&&y<1.57&&x<.32)||(x>=.25&&x<.67&&y>1.30&&y<1.63))shade='#42796e';
      color.set(shade);colors.set([color.r,color.g,color.b],i*3);
    }
    pos.needsUpdate=true;geometry.computeVertexNormals();
    // Average coincident seam normals without merging skin weights or UVs.
    const normals=geometry.attributes.normal,buckets=new Map();
    for(let i=0;i<pos.count;i++){
      const key=[pos.getX(i),pos.getY(i),pos.getZ(i)].map(v=>Math.round(v*100000)).join(',');
      if(!buckets.has(key))buckets.set(key,{sum:new T.Vector3(),indices:[]});
      const bucket=buckets.get(key);bucket.sum.add(new T.Vector3().fromBufferAttribute(normals,i));bucket.indices.push(i);
    }
    for(const {sum,indices} of buckets.values()){sum.normalize();for(const i of indices)normals.setXYZ(i,sum.x,sum.y,sum.z);}
    normals.needsUpdate=true;geometry.setAttribute('color',new T.BufferAttribute(colors,3));geometry.computeBoundingBox();geometry.computeBoundingSphere();
    mesh.geometry=geometry;material.vertexColors=true;mesh.material=material;
  });
}
