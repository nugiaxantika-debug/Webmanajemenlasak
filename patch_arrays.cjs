const fs = require('fs');
let code = fs.readFileSync('src/services/whatsapp.ts', 'utf8');

code = code.replace(
    /'.infowarn', 'infowarn'\];/,
    "'.infowarn', 'infowarn', '.cekidgc', 'cekidgc'];"
);

code = code.replace(
    /'.bratgambar', 'bratgambar'\];/,
    "'.bratgambar', 'bratgambar', '.hapusbgfoto', 'hapusbgfoto'];"
);

code = code.replace(
    /'.batampos', 'batampos'\];/,
    "'.batampos', 'batampos', '.infoloker', 'infoloker'];"
);

fs.writeFileSync('src/services/whatsapp.ts', code, 'utf8');
console.log("Patched arrays");
