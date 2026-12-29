import * as T from './vendor/three.module.min.js';

export const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z);
export const MOTION_TYPES=[
  'pushup','overhead_press','seated_row','bent_row','bicep_curl','squat','rdl',
  'db_press','db_lateral','db_reverse_fly','db_split_squat','db_calf',
  'db_row','db_curl','db_hammer_curl','db_tricep_ext',
  'bb_squat','bb_rdl','bb_row','bb_glute_bridge',
  'glute_bridge','crunch','reverse_crunch','heel_touch','plank','gripper_1'
];
const UP=V(0,1,0),clamp=T.MathUtils.clamp;
export const smooth=x=>{x=clamp(x,0,1);return x*x*x*(x*(x*6-15)+10);};
export function motionPhase(phase,type){
  if(type==='plank')return 0;
  if(type==='heel_touch')return phase<.5?smooth(phase*2):1-smooth((phase-.5)*2);
  if(phase<.12)return 0;if(phase<.4)return smooth((phase-.12)/.28);if(phase<.52)return 1;if(phase<.94)return 1-smooth((phase-.52)/.42);return 0;
}
export function planPose(type,t,knee=false){
  t=clamp(t,0,1);const p={type,t,rotation:0,hip:V(0,.949,0),spine:[V(0,1,0),V(0,1,0),V(0,1,0)],ankles:[V(.15,.086,0),V(-.15,.086,0)],legPole:V(0,0,1),arms:'down',floor:false};
  if(['overhead_press','db_press'].includes(type))p.arms='press';
  if(['bicep_curl','db_curl'].includes(type))p.arms='curl';
  if(type==='db_hammer_curl')p.arms='hammer';
  if(type==='db_tricep_ext')p.arms='tricep-ext';
  if(type==='db_lateral')p.arms='lateral';
  if(['squat','bb_squat'].includes(type)){p.hip.set(0,.949-.38*t,-.23*t);p.spine=p.spine.map(()=>V(0,1,.18*t).normalize());p.arms='rack';p.ankles=[V(.19,.086,.03),V(-.19,.086,.03)];}
  if(['rdl','bb_rdl','bent_row','bb_row','db_reverse_fly'].includes(type)){
    const hinge=['rdl','bb_rdl'].includes(type)?t:1;p.hip.set(0,.949-.055*hinge,-.26*hinge);p.spine=p.spine.map(()=>V(0,Math.cos(.95*hinge),Math.sin(.95*hinge)));p.arms=['bent_row','bb_row'].includes(type)?'row':type==='db_reverse_fly'?'fly':'down';
  }
  if(type==='db_row'){
    p.hip.set(0,.88,-.18);p.spine=p.spine.map(()=>V(0,Math.cos(.85),Math.sin(.85)));p.ankles=[V(.17,.086,.26),V(-.17,.086,-.28)];p.arms='one-row';
  }
  if(type==='db_split_squat'){p.hip.set(0,.86-.23*t,0);p.ankles=[V(.12,.086,.38),V(-.12,.16,-.36)];}
  if(type==='db_calf'){
    const a=.465+.58*t,y=.015+.159*Math.sin(a),z=.055-.159*Math.cos(a);
    p.hip.set(0,.949+y-.086,z+.087);p.ankles=[V(.15,y,z),V(-.15,y,z)];p.toes=[V(.15,.015,.055),V(-.15,.015,.055)];
  }
  if(type==='seated_row'){
    p.hip.set(0,.15,0);p.ankles=[V(.12,.09,.84),V(-.12,.09,.84)];p.legPole=V(0,1,0);p.arms='seated-row';p.floor=true;
  }
  if(['crunch','reverse_crunch','heel_touch','glute_bridge','bb_glute_bridge'].includes(type)){
    p.rotation=-Math.PI/2;p.floor=true;p.hip.set(0,.16,0);p.spine=p.spine.map(()=>V(0,0,-1));p.legPole=V(0,1,0);p.ankles=[V(.12,.085,.54),V(-.12,.085,.54)];p.arms='mat';
    if(type==='crunch'){p.spine=[V(0,.03+.12*t,-1),V(0,.05+.23*t,-1),V(0,.06+.37*t,-1)].map(v=>v.normalize());p.arms='cross';}
    if(type==='reverse_crunch'){p.hip.set(0,.16+.07*t,-.025*t);p.spine=[V(0,-.18*t,-1),V(0,-.13*t,-1),V(0,-.08*t,-1)].map(v=>v.normalize());p.legMode='reverse';}
    if(type==='heel_touch'){const s=t*2-1;p.spine=[V(.04*s,.12,-1),V(.10*s,.17,-1),V(.18*s,.17,-1)].map(v=>v.normalize());p.ankles=[V(.14,.085,.23),V(-.14,.085,.23)];p.arms='heels';}
    if(['glute_bridge','bb_glute_bridge'].includes(type)){p.hip.y=.16+.25*t;p.spine=p.spine.map(()=>V(0,-.55*t,-1).normalize());if(type==='bb_glute_bridge')p.arms='hip-bar';}
  }
  if(['plank','pushup'].includes(type)){
    p.rotation=Math.PI/2;p.floor=true;p.hip.set(0,type==='plank'?.28:.39-.15*t,0);p.spine=p.spine.map(()=>V(0,type==='plank'?.10:.32-.14*t,1).normalize());p.ankles=[V(.12,.1,-.84),V(-.12,.1,-.84)];p.legPole=V(0,1,0);p.arms=type;
    if(type==='pushup'&&knee){const a=.78-.26*t;p.hip.set(0,.075+.429*Math.sin(a),-.30+.429*Math.cos(a));p.kneeling=true;p.knees=[V(.12,.075,-.30),V(-.12,.075,-.30)];p.ankles=[V(.12,.22,-.72),V(-.12,.22,-.72)];}
  }
  return p;
}
export function twoBone(a,target,l1,l2,pole){
  const delta=target.clone().sub(a),raw=Math.max(delta.length(),1e-6),d=clamp(raw,Math.abs(l1-l2)+.0001,l1+l2-.0001),axis=delta.divideScalar(raw);
  let bend=pole.clone().addScaledVector(axis,-pole.dot(axis));if(bend.lengthSq()<1e-6)bend=V(1,.1,.2).addScaledVector(axis,-axis.x);bend.normalize();
  const along=(l1*l1-l2*l2+d*d)/(2*d),height=Math.sqrt(Math.max(0,l1*l1-along*along));
  return {middle:a.clone().addScaledVector(axis,along).addScaledVector(bend,height),end:a.clone().addScaledVector(axis,d),clamped:Math.abs(raw-d)};
}
export class FitnessRig{
  constructor(scene){
    this.scene=scene;this.bones={};this.rest=[];scene.traverse(n=>{if(n.isBone){this.bones[n.name]=n;this.rest.push([n,n.position.clone(),n.quaternion.clone()]);}if(n.isMesh){n.castShadow=true;n.receiveShadow=true;n.frustumCulled=false;}});
    scene.updateMatrixWorld(true);this.hipRest=this.position('pelvis');this.lengths={};for(const side of ['l','r'])for(const [a,b,key]of [['upperarm','lowerarm','arm'],['lowerarm','hand','forearm'],['thigh','calf','thigh'],['calf','foot','shin']])this.lengths[key+'_'+side]=this.position(a+'_'+side).distanceTo(this.position(b+'_'+side));
    this.contacts={};this.lastPose=null;
  }
  position(name){const b=this.bones[name];if(!b)throw Error('Missing bone '+name);return b.getWorldPosition(new T.Vector3());}
  aim(name,child,direction){
    const b=this.bones[name],a=this.position(name),from=this.position(child).sub(a);if(from.lengthSq()<1e-10||direction.lengthSq()<1e-10)return;
    const delta=new T.Quaternion().setFromUnitVectors(from.normalize(),direction.clone().normalize()),world=delta.multiply(b.getWorldQuaternion(new T.Quaternion()));
    b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(world));b.updateWorldMatrix(false,true);
  }
  point(name,child,target){this.aim(name,child,target.clone().sub(this.position(name)));}
  orientPalm(side,desired){
    const axis=this.position('middle_01_'+side).sub(this.position('hand_'+side)).normalize();
    const across=this.position('index_01_'+side).sub(this.position('pinky_01_'+side)).normalize();
    const normal=axis.clone().cross(across).normalize().multiplyScalar(side==='l'?1:-1);
    const projected=desired.clone().addScaledVector(axis,-desired.dot(axis));
    if(projected.lengthSq()<1e-6)return;projected.normalize();
    const angle=Math.atan2(axis.dot(normal.clone().cross(projected)),normal.dot(projected));
    const bone=this.bones['hand_'+side],world=new T.Quaternion().setFromAxisAngle(axis,angle).multiply(bone.getWorldQuaternion(new T.Quaternion()));
    bone.quaternion.copy(bone.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(world));bone.updateWorldMatrix(false,true);
  }
  limb(side,arm,target,pole){
    const names=arm?['upperarm','lowerarm','hand']:['thigh','calf','foot'],start=this.position(names[0]+'_'+side),lengths=arm?[this.lengths['arm_'+side],this.lengths['forearm_'+side]]:[this.lengths['thigh_'+side],this.lengths['shin_'+side]];
    const result=twoBone(start,target,...lengths,pole);this.point(names[0]+'_'+side,names[1]+'_'+side,result.middle);this.point(names[1]+'_'+side,names[2]+'_'+side,result.end);return result;
  }
  fingerCurl(side,amount){
    const wrist=this.position('hand_'+side),along=this.position('middle_01_'+side).sub(wrist).normalize(),across=this.position('index_01_'+side).sub(this.position('pinky_01_'+side)).normalize(),normal=along.clone().cross(across).normalize().multiplyScalar(side==='l'?1:-1);
    for(const finger of ['index','middle','ring','pinky'])for(let j=1;j<=3;j++){
      const b=this.bones[finger+'_0'+j+'_'+side],child=b.children.find(n=>n.isBone);if(!child)continue;const dir=child.getWorldPosition(V()).sub(b.getWorldPosition(V())).normalize(),axis=dir.clone().cross(normal).normalize(),world=new T.Quaternion().setFromAxisAngle(axis,amount*(j===1?.65:.9)).multiply(b.getWorldQuaternion(new T.Quaternion()));
      b.quaternion.copy(b.parent.getWorldQuaternion(new T.Quaternion()).invert().multiply(world));b.updateWorldMatrix(false,true);
    }
  }
  apply(type,t,{knee=false,boardHands=null}={}){
    for(const[b,p,q]of this.rest){b.position.copy(p);b.quaternion.copy(q);}this.scene.position.set(0,0,0);this.scene.rotation.set(0,0,0);
    const p=planPose(type,t,knee);this.scene.rotation.x=p.rotation;this.scene.updateMatrixWorld(true);this.scene.position.add(p.hip.clone().sub(this.position('pelvis')));this.scene.updateMatrixWorld(true);
    this.aim('spine_01','spine_02',p.spine[0]);this.aim('spine_02','spine_03',p.spine[1]);this.aim('spine_03','neck_01',p.spine[2]);this.aim('neck_01','Head',p.spine[2]);
    for(let i=0;i<2;i++){
      const side=i?'r':'l',sign=i?-1:1,hip=this.position('thigh_'+side);
      if(p.legMode==='reverse'){
        const a=.12+.28*t,k=hip.clone().add(V(0,Math.cos(a),-Math.sin(a)).multiplyScalar(this.lengths['thigh_'+side]));this.point('thigh_'+side,'calf_'+side,k);this.aim('calf_'+side,'foot_'+side,V(0,Math.sin(a),Math.cos(a)));
      }else if(p.kneeling){this.point('thigh_'+side,'calf_'+side,p.knees[i]);this.point('calf_'+side,'foot_'+side,p.ankles[i]);}
      else this.limb(side,false,p.ankles[i],p.legPole);
      if(p.toes)this.point('foot_'+side,'ball_'+side,p.toes[i]);else this.aim('foot_'+side,'ball_'+side,p.rotation===Math.PI/2?V(0,-.6,-.8):p.legMode==='reverse'?V(0,.1,1):type==='db_split_squat'&&side==='r'?V(0,-.9,.435):V(0,-.45,.89));
      const s=this.position('upperarm_'+side),pole=V(sign*.2,0,-1);let target=s.clone().add(V(sign*.02,-.48,.05)),fingerDirection=V(0,-1,.1);
      if(p.arms==='press'){target=V(sign*(.28-.04*t),p.hip.y+.54+.44*t,.15-.10*t);pole.set(sign,0,0);fingerDirection.set(0,1,0);}
      if(p.arms==='rack'){target=V(sign*.26,s.y+.03,s.z+.14);pole.set(0,-1,.4);fingerDirection.set(0,1,0);}
      if(p.arms==='row'||p.arms==='seated-row'){
        target=p.arms==='seated-row'?V(sign*.18,.65-.1*t,.44-.32*t):s.clone().add(V(sign*.02,-.47+.26*t,.03-.30*t));pole.set(0,0,-1);fingerDirection.set(0,0,1);
      }
      if(p.arms==='one-row'){
        if(i===0){target=this.position('calf_l').clone().add(V(0,.05,.02));pole.set(.2,0,-1);fingerDirection.set(0,-1,0);}
        else{target=s.clone().add(V(-.02,-.45+.27*t,.02-.26*t));pole.set(0,0,-1);fingerDirection.set(0,0,1);}
      }
      if(p.arms==='tricep-ext'){
        const ext=1-t;
        target=V(sign*.065,p.hip.y+.68+.28*ext,-.12+.10*ext);pole.set(sign*.35,.2,.85);fingerDirection.set(0,1,0);
      }
      if(['curl','hammer','lateral','fly'].includes(p.arms)){
        const isCurl=p.arms==='curl'||p.arms==='hammer';
        const a=isCurl?0:.08+1.35*t,upper=isCurl?V(0,-1,.015):V(sign*Math.sin(a),-Math.cos(a),.10).normalize();
        this.aim('upperarm_'+side,'lowerarm_'+side,upper);this.aim('lowerarm_'+side,'hand_'+side,isCurl?V(0,-Math.cos(2.25*t),Math.sin(2.25*t)):upper.clone().add(V(0,0,.14)).normalize());target=null;fingerDirection=isCurl?V(0,-Math.cos(2.25*t),Math.sin(2.25*t)):upper;
      }
      if(p.arms==='cross'){target=s.clone().add(V(-sign*.11,.12,.20));pole.set(sign,1,0);fingerDirection.set(-sign,0,.2);}
      if(p.arms==='mat'){target=s.clone().add(V(sign*.03,-.055,.47));pole.set(sign,-.05,0);fingerDirection.set(0,0,1);}
      if(p.arms==='hip-bar'){target=V(sign*.24,p.hip.y+.08,p.hip.z+.06);pole.set(sign,-.4,0);fingerDirection.set(0,0,1);}
      if(p.arms==='heels'){const active=i?1-t:t;target=V(sign*(.21+.02*active),.18,p.ankles[i].z-.20-.09*(1-active));pole.set(sign,.1,0);fingerDirection.set(0,0,1);}
      if(p.arms==='plank'){
        this.aim('upperarm_'+side,'lowerarm_'+side,V(0,-1,0));this.aim('lowerarm_'+side,'hand_'+side,V(0,0,1));target=null;fingerDirection.set(0,0,1);
      }
      if(p.arms==='pushup'){const h=boardHands?.[i]||V(sign*.23,.12,.60);target=h.clone().add(V(0,.015,-.09));pole.set(sign*.45,0,-1);fingerDirection.set(0,0,1);}
      if(type==='gripper_1'){target=V(sign*.22,p.hip.y+.23,.26);pole.set(0,-1,0);fingerDirection.set(0,0,1);}
      if(target)this.limb(side,true,target,pole);
      this.aim('hand_'+side,'middle_01_'+side,fingerDirection);
      let palm=V(-sign,0,0);
      if(p.floor)palm.set(0,-1,0);
      if(p.arms==='press'||p.arms==='rack')palm.set(0,0,1);
      if(p.arms==='curl')palm.set(0,Math.sin(2.25*t),Math.cos(2.25*t));
      if(p.arms==='hammer')palm.set(-sign,0,0);
      if(p.arms==='lateral'||p.arms==='fly')palm.set(-sign*Math.cos(.08+1.35*t),-Math.sin(.08+1.35*t),0);
      this.orientPalm(side,palm);
      const gripping=['overhead_press','seated_row','bent_row','bicep_curl','squat','rdl','db_press','db_lateral','db_reverse_fly','db_split_squat','db_calf','db_row','db_curl','db_hammer_curl','db_tricep_ext','bb_squat','bb_rdl','bb_row','bb_glute_bridge','pushup','gripper_1'].includes(type);
      if(gripping&&!(type==='db_row'&&i===0)){
        this.fingerCurl(side,type==='gripper_1'?.55+.40*t:.95);
        this.point('thumb_01_'+side,'thumb_02_'+side,this.position('index_02_'+side));
        this.point('thumb_02_'+side,'thumb_03_'+side,this.position('middle_02_'+side));
      }
    }
    this.scene.updateMatrixWorld(true);this.lastPose=p;
    this.contacts={feet:['l','r'].map(s=>this.position('ball_'+s)),hands:['l','r'].map(s=>this.position('hand_'+s).lerp(this.position('middle_01_'+s),.75)),hip:this.position('pelvis')};
    return this.contacts;
  }
}
