"""Build the Cinematic Nexus from meter-scale primitives and curved profiles."""
import bpy, math, random, sys
from pathlib import Path
from mathutils import Vector
from math import sin, cos, pi
ROOT = Path(__file__).resolve().parents[2]
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
rng = random.Random(806)

def material(name, color, metallic=0, roughness=.4, emission=0):
    m=bpy.data.materials.new(name); m.use_nodes=True; m.diffuse_color=(*color,1)
    p=m.node_tree.nodes.get('Principled BSDF')
    for key,value in {'Base Color':(*color,1),'Metallic':metallic,'Roughness':roughness,'Emission Color':(*color,1),'Emission Strength':emission}.items():
        p.inputs[key].default_value=value
    return m

ivory=material('Ivory ceramic',(.76,.68,.52),.26,.28)
navy=material('Midnight enamel',(.023,.043,.100),.56,.25)
gold=material('Champagne alloy',(.60,.34,.11),.81,.28)
cyan=material('Cyan light',(.025,.58,.86),.13,.24,2.8)
warm=material('Amber light',(.87,.36,.085),.15,.28,2.6)
water=material('Reflecting basins',(.019,.16,.22),.51,.14)
glass=material('Blue tinted glazing',(.07,.23,.37),.55,.18)
glass.node_tree.nodes.get('Principled BSDF').inputs['Alpha'].default_value=.27
pink=material('Sakura rose',(.87,.26,.43),.02,.64,.22)
pale=material('Sakura blush',(.92,.61,.68),.04,.63,.16)
bark=material('Sakura bark',(.115,.051,.062),.04,.77)
ground=material('Garden ground',(.038,.067,.072),.05,.8)

def finish(name, m):
    o=bpy.context.object; o.name=name; o.data.materials.append(m); return o

def box(name,p,s,m,bevel=0):
    bpy.ops.mesh.primitive_cube_add(size=1,location=p)
    o=finish(name,m); o.dimensions=s
    bpy.ops.object.transform_apply(location=False,rotation=False,scale=True)
    if bevel:
        mod=o.modifiers.new('Machined edges','BEVEL'); mod.width=bevel; mod.segments=2
        bpy.ops.object.modifier_apply(modifier=mod.name)
    return o

def cylinder(name,p,r,depth,m,vertices=64):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices,radius=r,depth=depth,location=p)
    return finish(name,m)

def line(name,points,r,m):
    c=bpy.data.curves.new(name,'CURVE');c.dimensions='3D';c.bevel_depth=r;c.bevel_resolution=1
    sp=c.splines.new('POLY');sp.points.add(len(points)-1)
    for p,co in zip(sp.points,points):p.co=(*co,1)
    o=bpy.data.objects.new(name,c);scene.collection.objects.link(o);c.materials.append(m)

def arc(name,r,start,end,z,m,width=.045,center=(0,10)):
    line(name,[(center[0]+r*cos(start+(end-start)*i/64),center[1]+r*sin(start+(end-start)*i/64),z) for i in range(65)],width,m)

def ring(name,r0,r1,z0,z1,start,end,m,steps=64):
    verts=[];faces=[]
    for i in range(steps+1):
        a=start+(end-start)*i/steps
        verts.extend([(r*cos(a),10+r*sin(a),z) for r,z in [(r0,z0),(r1,z0),(r1,z1),(r0,z1)]])
    for i in range(steps):
        for k in range(4):
            a=4*i+k;b=4*i+(k+1)%4;faces.append((a,b,b+4,a+4))
    faces.extend([(3,2,1,0),tuple(range(steps*4,steps*4+4))])
    mesh=bpy.data.meshes.new(name);mesh.from_pydata(verts,[],faces);mesh.update()
    o=bpy.data.objects.new(name,mesh);scene.collection.objects.link(o);mesh.materials.append(m)

def canopy(side):
    vertices=[];faces=[]
    for i in range(43):
        t=i/42
        x=side*(2.35+13.85*t)
        front=-2+1.6*sin(t*pi*.95)+4.41*t
        rise=7.8+2.95*sin(t*pi*.62)
        for y,z in [(front,rise),(front+5.7,rise-.76)]:
            vertices.extend([(x,y,z),(x,y,z-.18)])
    for i in range(42):
        for j,k in [(0,2),(2,3),(3,1),(1,0)]:
            faces.append((i*4+j,i*4+k,i*4+4+k,i*4+4+j))
    faces.extend([(0,1,3,2),(168,170,171,169)])
    mesh=bpy.data.meshes.new('Swept ceramic roof skin');mesh.from_pydata(vertices,[],faces);mesh.update()
    o=bpy.data.objects.new('Swept ceramic roof skin',mesh);scene.collection.objects.link(o);mesh.materials.append(ivory)

box('Garden estate',(0,1,-.40),(105,110,.58),ground)
cylinder('Atrium terrazzo',(0,10,-.15),10.75,.32,ivory)
for r in [2.15,3.3,6.8,9.06]:arc('Inlaid orbital line',r,0,2*pi,.018,gold,.024)
cylinder('Hologram footing',(0,10,.13),1.22,.28,navy)
arc('Hologram power ring',1.12,0,2*pi,.29,cyan,.042)
# Coordinate convention: the entrance is on the south tangent; seven exhibit bays surround the rotunda.
angles=[math.radians(a) for a in [-151,-12,29,70,110,151,192]]
angles.sort()
for i,a in enumerate(angles):
    x,y=10*cos(a),10+10*sin(a)
    def portal(label,z,w,h,depth,m):
        o=box(label,(x,y,z),(w,depth,h),m,.08);o.rotation_euler.z=a+pi/2
    portal('Recessed future gallery door',1.65,2.58,3.3,.24,navy)
    portal('Portal lintel',3.41,3.20,.23,.38,gold)
    for side in [-1,1]:
        xx=x-side*1.39*sin(a); yy=y+side*1.39*cos(a)
        cylinder('Door jamb',(xx,yy,1.72),.12,3.44,gold,12)
for i in range(32):
    a=2*pi*i/32
    if abs(((a+pi/2+pi)%(2*pi))-pi)<.37:continue
    x,y=10.12*cos(a),10+10.12*sin(a)
    cylinder('Glazing mullion',(x,y,3.82),.095,7.65,gold,10)
for z in [4.30,7.47,8.28]:
    ring('Structural ribbon',9.91,10.55,z,z+.21,0,2*pi,ivory)
    arc('Atrium ribbon light',9.86,0,2*pi,z-.028,cyan,.033)
ring('Curved glazed drum',10.06,10.09,.06,7.45,-1.19,4.34,glass)
ring('Upper promenade',7.92,10.44,4.14,4.36,-.38,3.34,navy)
arc('Balcony rail',8.03,-.38,3.34,5.35,gold,.065)
ring('Balcony glass',8.02,8.05,4.36,5.32,-.38,3.34,glass)
for i in range(24):
    a=-1.11+i*.033
    ring('Sweeping stair',7.92,9.58,.01,(i+1)*.174,a,a+.041,ivory,3)
arc('Balcony edge light',7.93,-.38,3.34,4.16,warm,.031)
for i in range(12):
    a=i*2*pi/12
    line('Vault rib',[(r*cos(a),10+r*sin(a),z) for r,z in [(10.3,7.62),(9.6,8.28),(8,9.02),(5.7,9.90),(3.65,10.32)]],.094,gold)
ring('Sky lantern crown',3.64,4.02,10.25,10.49,0,2*pi,ivory)
arc('Oculus light',3.63,0,2*pi,10.27,cyan,.06)
for side in [-1,1]:
    canopy(side)
    for layer in range(2):
        pts=[(side*(2.35+i*.33),-2+1.6*sin(i*pi/44)+i*.105,7.8-layer*.46+2.95*sin(i*pi/68)) for i in range(43)]
        line('Ivory flying canopy',pts,.43,ivory)
        line('Canopy light seam',[(x,y-.27,z-.26) for x,y,z in pts],.052,cyan)
    for i in range(9):
        x=side*(3.2+i*1.29);y=-.15+abs(x)*.13
        h=7.2+1.64*sin(i*pi/11)
        o=box('Curved frontage glass',(x,y,h/2),(1.23,.13,h),glass);o.rotation_euler.z=side*.13
        cylinder('Facade fin',(x-.61,y,h/2),.09,h,gold,10)
    for x in [2.43,2.66]:
        box('Entrance pilaster',(side*x,-.34,3.76),(.18,.54,7.52),gold,.07)
    box('Water court coping',(side*6.2,-7.7,.02),(4.65,11.9,.35),ivory,.18)
    box('Water court',(side*6.2,-7.7,.208),(4.34,11.55,.028),water,.10)
    for i in range(6):
        box('Walkway strip',(side*2.3,-2.3-i*2.75,.05),(.052,2.33,.035),cyan)
    for i in range(5):
        x=side*(9.1+i%2*2.1);y=-3.8-i*3.41; h=rng.uniform(2.6,4.3)
        line('Sakura trunk',[(x,y,0),(x+.13,y+.08,h*.48),(x-.18,y,h)],.14,bark)
        for j in range(7):
            a=j*2.39; tx=x+cos(a)*rng.uniform(.65,1.6);ty=y+sin(a)*rng.uniform(.65,1.6)
            line('Sakura branch',[(x,y,h*.50),(tx,ty,h+rng.uniform(-.5,.47))],.047,bark)
            for _ in range(5):
                bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=rng.uniform(.31,.69),location=(tx+rng.uniform(-.54,.54),ty+rng.uniform(-.54,.54),h+rng.uniform(-.23,.65)))
                o=finish('Blossom crown',rng.choice([pink,pale]));o.scale.z=.64
for i in range(20):
    box('Ivory approach slab',(0,-.7-i*1.15,-.06),(4.48,1.10,.13),ivory,.04)
box('Entrance transom',(0,-.30,7.58),(5.3,.67,.36),ivory,.15)
box('Entrance upper glazing',(0,-.21,5.92),(4.63,.11,2.91),glass,.05)
for z in [4.51,5.78,7.28]:
    box('Entrance transom mullion',(0,-.29,z),(4.68,.19,.09),gold,.025)
for x in [-.77,.77]:
    box('Entrance vertical mullion',(x,-.28,5.88),(.08,.14,2.88),gold,.017)

review_doors=[]
for side in [-1,1]:
    review_doors.append(box('Review only - animated portal leaf',(side*1.18,-.36,2.22),(2.35,.19,4.44),navy,.054))
    review_doors.append(box('Review only - portal illumination',(side*2.12,-.47,2.22),(.045,.018,4.3),cyan))
bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=2,radius=.69,location=(0,10,2.06))
core=finish('Review only - hologram core',cyan)
mod=core.modifiers.new('Hologram geometry','WIREFRAME');mod.thickness=.015
review=[*review_doors,core]

# Convert and batch the static export by finish. Retain the editable component scene in Blender.
render_dir=ROOT/'blender'/'renders'
scene.world=bpy.data.worlds.new('Midnight sky');scene.world.use_nodes=True
scene.world.node_tree.nodes['Background'].inputs[0].default_value=(.045,.075,.17,1)
scene.world.node_tree.nodes['Background'].inputs[1].default_value=.46
def area(name,p,target,energy,color,size):
    d=bpy.data.lights.new(name,'AREA');d.energy=energy;d.color=color;d.shape='DISK';d.size=size
    o=bpy.data.objects.new(name,d);scene.collection.objects.link(o);o.location=p;o.rotation_euler=(Vector(target)-o.location).to_track_quat('-Z','Y').to_euler()
area('Moon key',(-12,-11,17),(0,1,0),4700,(.38,.63,1),14)
area('Twilight rim',(14,5,15),(0,0,3),5100,(.47,.54,1),16)
area('Entry wash',(0,-8,7),(0,0,3),1900,(1,.57,.32),7)
area('Oculus bounce',(0,10,9),(0,10,0),3400,(.53,.82,1),8)
area('Stair wash',(1,16,6),(7,14,2),850,(1,.55,.29),5)
camera_data=bpy.data.cameras.new('Architecture review')
camera=bpy.data.objects.new('Architecture review',camera_data);scene.collection.objects.link(camera);scene.camera=camera
def angle(p,t,lens):
    camera.location=p;camera.rotation_euler=(Vector(t)-camera.location).to_track_quat('-Z','Y').to_euler();camera_data.lens=lens
angle((13,-30,10),(0,3,4),40)
scene.render.engine='CYCLES';scene.cycles.samples=16;scene.cycles.use_denoising=True
scene.render.resolution_x=1280;scene.render.resolution_y=720;scene.render.resolution_percentage=100
bpy.ops.wm.save_as_mainfile(filepath=str(ROOT/'blender/models/cinematic-nexus.blend'),compress=True)
architecture=[o for o in scene.objects if o.type in {'MESH','CURVE'} and o not in review]
bpy.ops.object.select_all(action='DESELECT')
for o in architecture:o.select_set(True)
bpy.context.view_layer.objects.active=architecture[0]
bpy.ops.object.convert(target='MESH')
groups={}
for o in bpy.context.selected_objects:groups.setdefault(o.data.materials[0].name,[]).append(o)
for name,objects in groups.items():
    bpy.ops.object.select_all(action='DESELECT')
    for o in objects:o.select_set(True)
    bpy.context.view_layer.objects.active=objects[0]
    bpy.ops.object.join();bpy.context.object.name=name
bpy.ops.object.select_all(action='DESELECT')
for o in scene.objects:
    if o.type=='MESH' and o not in review:o.select_set(True)
bpy.ops.export_scene.gltf(filepath=str(ROOT/'public/models/cinematic-nexus.glb'),use_selection=True,export_materials='EXPORT',export_texcoords=False,export_cameras=False,export_lights=False,export_meshopt_compression_enable=True,export_meshopt_extension='EXT_meshopt_compression')
if '--render' in sys.argv:
    for filename,p,t,lens in [('exterior',(13,-31,9),(0,3,4),40),('grand-hall',(0,2,2.4),(0,11,4.2),20),('arrival',(-4,-10,3.2),(0,1,3.9),26)]:
        for door in review_doors:door.hide_render=filename=='grand-hall'
        core.hide_render=filename!='grand-hall'
        angle(p,t,lens);scene.render.filepath=str(render_dir/(filename+'.png'));bpy.ops.render.render(write_still=True)
