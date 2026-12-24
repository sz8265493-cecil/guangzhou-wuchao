// source.cjs 单独保留，供旧版五年战役的固定种子复跑。
module.exports=require('./source.cjs')+'\n'+require('node:fs').readFileSync('river.js','utf8');
module.exports+='\n'+require('node:fs').readFileSync('personal.js','utf8');
module.exports+='\n'+require('node:fs').readFileSync('patrol-data.js','utf8');
module.exports+='\n'+require('node:fs').readFileSync('campaign.js','utf8');
module.exports+='\n'+require('node:fs').readFileSync('initiative.js','utf8');
module.exports+='\n'+require('node:fs').readFileSync('patrol.js','utf8');

module.exports+='\n'+require('node:fs').readFileSync('five-years.js','utf8');

for(const f of ['echoes.js','relay.js','modes.js'])module.exports+='\n'+require('node:fs').readFileSync(f,'utf8');
