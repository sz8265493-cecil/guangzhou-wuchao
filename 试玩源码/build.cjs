const fs=require('fs'),read=f=>fs.readFileSync(f,'utf8');
const optional=f=>fs.existsSync(f)?[f]:[];
const src=['engine.js','chapters.js','systems.js','heroes.js','harbor.js','treasury.js',...optional('training.js'),'battlefields.js','river.js','personal.js','patrol-data.js','campaign.js','initiative.js','patrol.js','five-years.js','echoes.js','relay.js','modes.js','ui.js','river-ui.js','party.js','voyage.js','prologue.js','dock.js','harbor-ui.js','wake-script.js',...optional('stories.js'),...optional('training-ui.js'),'field-ui.js','personal-ui.js','campaign-ui.js','costumes.js','costume-ui.js','encounter.js','relay-ui.js','stamps.js','frame.js','journey-map.js','portal.js','five-ui.js','save-slots.js'].map(read).join('\n')+'\nstartPortal();';
new Function(src);
const css=['view.css','voyage.css','party.css','harbor.css','dock.css',...optional('stories.css'),...optional('training.css'),'field.css','save-slots.css','personal.css','costume.css','five.css','relay.css','encounter.css','journey-map.css','portal.css'].map(read).join('\n');
// 同一份模板生成可直接打开的目录版和可单独分发的离线版。
function assemble(asset) {
  return read('shell.html')
    .replace('/*STYLE*/', () => css.replaceAll('url(@delta)','none'))
    .replace('/*JS*/', () => src)
    .replace(/@paper([0-4])/g, (_,n) => asset('series/event-' + n + '.png'))
    .replace('@towerCroc', () => asset('series/tower-croc.png'))
    .replace(/@delta\b/g, () => asset('series/delta.png'))
    .replace(/@(stonecourt|lingnan|cast|croc|foes|rivergate|crew|series\/[a-z-]+)\b/g, (_,n) => asset(n + '.webp'));
}
function write(output, html) {
  const staging=output+'.'+process.pid+'.tmp';
  fs.writeFileSync(staging,html);
  fs.renameSync(staging,output);
}
const web=assemble(file => '试玩源码/assets/' + file);
const offline=assemble(file => 'data:image/' + file.split('.').pop() + ';base64,' + fs.readFileSync('assets/'+file).toString('base64'));
write('../index.html',web);
write('../广州无潮-回头一潮.html',offline);
