const fs = require('fs');
const parser = require('@babel/parser');

const files = [
  'app/containers/App/shared/forms/RequestDtoFormikForm.js',
  'app/containers/App/Pages/Patient/NewQueue.js',
  'app/containers/App/Pages/BlankPage/index.js',
  'app/containers/Template/components/PapperBlock/PapperBlock.js'
];

files.forEach(file => {
  try {
    const code = fs.readFileSync(file, 'utf8');
    parser.parse(code, {
      sourceType: 'module',
      plugins: ['jsx', 'classProperties', 'objectRestSpread', 'dynamicImport']
    });
    console.log(`${file}: PARSE SUCCESS`);
  } catch (err) {
    console.error(`${file}: PARSE ERROR: ${err.message}`);
  }
});
