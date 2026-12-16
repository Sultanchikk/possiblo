// Uniaxial, determinant-one deformation. Directions are in character root space.
class SquashStretchModifier {
  constructor(root){
    this.root=root;root.matrixAutoUpdate=false;
  }
  static pulse(age,frames){
    const duration=Math.max(3,Math.min(5,Math.round(frames)));
    if(age<0||age>=duration)return 0;
    const u=age/duration;
    return Math.cos(5.2*u)*Math.exp(-2.4*u)*(1-u*u);
  }
  apply(pivot,axis,amount){
    const m=this.root.matrix.identity();
    if(axis.lengthSq()>1e-10 && Math.abs(amount)>1e-8){
      const n=axis.clone().normalize(), along=Math.max(.55,Math.min(1.55,1+amount));
      const cross=1/Math.sqrt(along);
      const v=n.toArray();
      for(let i=0;i<3;i++)for(let j=0;j<3;j++)
        m.elements[i+4*j]=(i===j?cross:0)+(along-cross)*v[i]*v[j];
      m.setPosition(pivot.clone().sub(pivot.clone().applyMatrix4(m)));
    }
    this.root.matrixWorldNeedsUpdate=true;
    return m;
  }
}
