import json
P='Close top-down photograph of the surface of a calm dark lake at dusk, water filling the entire picture from edge to edge: deep teal water covered evenly everywhere with small soft horizontal ripples, the same size and brightness in every part of the picture, soft diffuse overcast light, low contrast. Uniform texture reference. No shore, no walls, no lights, no reflections of lamps, no objects.'
json.dump([{'out':f'gen/tex_water{s}.png','prompt':P,'w':768,'h':576,'seed':s} for s in(31,32)],open('gen/j7.json','w'),indent=1)
