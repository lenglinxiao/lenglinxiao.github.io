const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
const html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const css = fs.readFileSync(path.join(root, 'css', 'style.css'), 'utf8');
const js = fs.readFileSync(path.join(root, 'js', 'script.js'), 'utf8');

const checks = [
  ['title', html.includes('<title>冷林啸 | 个人主页</title>')],
  ['public handle heading', html.includes('<h2 id="home-title">你好，我是 lenglinxiao</h2>')],
  ['no real name hero brand', html.includes('<a class="nav-brand" href="#page-top">lenglinxiao</a>')],
  ['positioning', html.includes('全栈 / 系统工程 / 技术博客作者')],
  ['fixed header', html.includes('class="site-header"')],
  ['hero section', html.includes('class="hero-section"')],
  ['hero background image', css.includes('images/banner.jpg')],
  ['floating avatar image', html.includes('<img src="/css/images/avatar.jpeg" alt="lenglinxiao 的头像">')],
  ['home section', html.includes('id="home"')],
  ['projects section', html.includes('id="projects"')],
  ['blog section', html.includes('id="blog"')],
  ['experience section', html.includes('id="experience"')],
  ['about section', html.includes('id="about"')],
  ['github link', html.includes('https://github.com/lenglinxiao')],
  ['local css', html.includes('href="/css/style.css"')],
  ['local js', html.includes('src="/js/script.js"')],
  ['project items', (html.match(/class="project-item/g) || []).length >= 3],
  ['blog items', (html.match(/class="blog-item/g) || []).length >= 3],
  ['experience items', (html.match(/class="timeline-item/g) || []).length >= 3],
  ['skill tags', (html.match(/class="skill-tag/g) || []).length >= 8],
  ['responsive css', css.includes('@media (max-width: 760px)')],
  ['mobile nav script', js.includes('navToggle')],
  ['active nav script', js.includes('IntersectionObserver')],
];

const failures = checks.filter(([, passed]) => !passed).map(([name]) => name);

if (failures.length) {
  console.error(`Homepage verification failed: ${failures.join(', ')}`);
  process.exit(1);
}

console.log(`Homepage verification passed: ${checks.length} checks`);
