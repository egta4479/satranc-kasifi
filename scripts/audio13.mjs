import {lessons} from '../public/mastery-lessons.mjs'
import {writeFileSync} from 'node:fs'
global.window={};global.Audio=class{}
const {spoken}=await import('../public/voice12.mjs')
const {clips}=await import('../public/lessons12.mjs')
writeFileSync(process.argv[2] || 't13.json',JSON.stringify(clips.map(t=>spoken(t).replace(/zugzwang/gi,'tsug ts vang').replace(/Lucena/g,'Lusena').replace(/Philidor/g,'Filidor'))))
