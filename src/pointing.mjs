// Screen pixels. Finger contact stays below the visible tip in either view.
export const liftFor=height=>Math.min(56,Math.max(34,Math.round(height*.135)))
export function pointShift(type,box,lock,previous,x,y){
 if(lock)return {dx:previous.u-(x-box.left)/box.width,dy:previous.v-(y-box.top)/box.height}
 return {dx:0,dy:type==='touch'?-liftFor(box.height)/box.height:0}
}
