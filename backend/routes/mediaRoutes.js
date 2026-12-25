const express = require('express');
const fs = require('node:fs/promises');
const path = require('node:path');
const { randomUUID } = require('node:crypto');
const authenticate = require('../middleware/authMiddleware');
const router = express.Router();
const directory = path.resolve(process.env.MEDIA_DIR || path.join(__dirname, '../uploads/property-media'));
router.use('/files', express.static(directory, { index: false, setHeaders(res) { res.setHeader('X-Content-Type-Options', 'nosniff'); } }));
router.post('/', authenticate, express.raw({ type: ['image/jpeg','image/png','image/webp','video/mp4','video/webm','video/quicktime'], limit: '50mb' }), async (req,res) => {
  try {
    const b = req.body;
    const type = req.get('Content-Type');
    const ext = {'image/jpeg':'jpg','image/png':'png','image/webp':'webp','video/mp4':'mp4','video/webm':'webm','video/quicktime':'mov'}[type];
    if (!ext || !Buffer.isBuffer(b) || b.length < 12) return res.status(400).json({message:'Unsupported or empty file.'});
    const valid = ext==='jpg' ? b[0]===255 && b[1]===216 && b[2]===255 : ext==='png' ? b.subarray(0,8).equals(Buffer.from([137,80,78,71,13,10,26,10])) : ext==='webp' ? b.toString('ascii',0,4)==='RIFF' && b.toString('ascii',8,12)==='WEBP' : ext==='webm' ? b.subarray(0,4).equals(Buffer.from([26,69,223,163])) : b.toString('ascii',4,8)==='ftyp';
    if (!valid || (type.startsWith('image/') && b.length>10*1024*1024)) return res.status(400).json({message:'Invalid file or photo exceeds 10 MB.'});
    await fs.mkdir(directory,{recursive:true});
    const name = `${randomUUID()}.${ext}`;
    await fs.writeFile(path.join(directory,name),b,{flag:'wx'});
    res.status(201).json({success:true,path:`/api/media/files/${name}`});
  } catch(e) { res.status(500).json({message:'Media upload failed.'}); }
});
router.use((err,req,res,next)=>res.status(err.status===413?413:400).json({message:err.status===413?'File exceeds 50 MB.':'Invalid upload.'}));
module.exports = router;
