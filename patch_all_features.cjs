const fs = require('fs');
let code = fs.readFileSync('src/services/whatsapp.ts', 'utf8');

// Add FormData import
if (!code.includes('import FormData from "form-data";')) {
    code = code.replace('import axios from "axios";', 'import axios from "axios";\nimport FormData from "form-data";');
}

// Update arrays
code = code.replace(
    /const groupCommands = \[\'\.afk\', \'afk\', .*?\'infowarn\'\];/,
    "$&".replace("];", ", '.cekidgc', 'cekidgc'];")
);

code = code.replace(
    /const stickerCommands = \[\'\.stickermenu\', \'stickermenu\', .*?\'bratgambar\'\];/,
    "$&".replace("];", ", '.hapusbgfoto', 'hapusbgfoto'];")
);

code = code.replace(
    /const beritaCommands = \[\'\.beritamenu\', \'beritamenu\', .*?\'batampos\'\];/,
    "$&".replace("];", ", '.infoloker', 'infoloker'];")
);

// Update menu texts
code = code.replace(
    /│ \.infowarn - info peringatan saya\/seseorang`/g,
    "│ .infowarn - info peringatan saya/seseorang\n│ .cekidgc - cek ID grup`"
);

code = code.replace(
    /│ \.bratgambar - buat stiker brat dari gambar`/g,
    "│ .bratgambar - buat stiker brat dari gambar\n│ .hapusbgfoto - hapus background foto`"
);

code = code.replace(
    /│ \.batampos`/g,
    "│ .batampos\n│ .infoloker`"
);

// Add handlers
const cekidgcLogic = `
    } else if (body.startsWith(".cekidgc") || body.startsWith("cekidgc")) {
      const args = body.split(" ");
      const link = args[1];
      if (link && link.includes("chat.whatsapp.com/")) {
        const code = link.split("chat.whatsapp.com/")[1].split("?")[0];
        try {
          const inviteInfo = await this.sock.groupGetInviteInfo(code);
          await this.sock.sendMessage(jid, { text: \`📌 *Info Grup dari Link*\n\n*ID:* \${inviteInfo.id}\n*Nama:* \${inviteInfo.subject}\n*Pembuat:* \${inviteInfo.owner ? inviteInfo.owner.split("@")[0] : '-'}\n*Jumlah Member:* \${inviteInfo.size}\` }, { quoted: msg });
        } catch (e) {
          await this.sock.sendMessage(jid, { text: "❌ Link grup tidak valid atau bot tidak bisa mengeceknya." }, { quoted: msg });
        }
      } else {
        if (msg.key.remoteJid?.endsWith("@g.us")) {
          await this.sock.sendMessage(jid, { text: \`📌 *ID Grup Ini:*\n\n\${msg.key.remoteJid}\` }, { quoted: msg });
        } else {
          await this.sock.sendMessage(jid, { text: "⚠️ Perintah ini harus digunakan di dalam grup atau sertakan link invite grup." }, { quoted: msg });
        }
      }
`;
if (!code.includes('body.startsWith(".cekidgc")')) {
    code = code.replace('} else if (body.startsWith(".kickall")', cekidgcLogic.trim() + '\n    } else if (body.startsWith(".kickall")');
}

const hapusbgLogic = `
    } else if (body.startsWith(".hapusbgfoto") || body.startsWith("hapusbgfoto")) {
      const isQuotedImage = msg.message?.extendedTextMessage?.contextInfo?.quotedMessage?.imageMessage;
      const isImage = msg.message?.imageMessage;
      const mediaMessage = isQuotedImage ? { message: { imageMessage: isQuotedImage } } : isImage ? msg : null;
      
      if (mediaMessage) {
        try {
          await this.sock.sendMessage(jid, { text: "⏳ Sedang memproses penghapusan background, mohon tunggu..." }, { quoted: msg });
          const buffer = await downloadMediaMessage(mediaMessage, 'buffer', {}, { logger: pino({ level: 'silent' }), reuploadRequest: this.sock.updateMediaMessage });
          
          const form = new FormData();
          form.append('image', buffer, 'image.png');
          const res = await axios.post('https://api.ryzendesu.vip/api/ai/removebg', form, {
            headers: form.getHeaders(),
            responseType: 'arraybuffer'
          });
          
          if (res.data && res.data.length > 0) {
            await this.sock.sendMessage(jid, { image: res.data, caption: "✅ Berhasil menghapus background!" }, { quoted: msg });
          } else {
            throw new Error("Empty response");
          }
        } catch (e) {
          console.error("Hapusbg error:", e.message);
          await this.sock.sendMessage(jid, { text: "❌ Gagal menghapus background. Coba lagi nanti." }, { quoted: msg });
        }
      } else {
        await this.sock.sendMessage(jid, { text: "Kirim atau balas gambar dengan caption .hapusbgfoto" }, { quoted: msg });
      }
`;

if (!code.includes('body.startsWith(".hapusbgfoto")')) {
    code = code.replace('} else if (body.startsWith(".stiker")', hapusbgLogic.trim() + '\n    } else if (body.startsWith(".stiker")');
}

// Add infoloker handler inside berita switch
if (!code.includes('case "infoloker":')) {
    code = code.replace(
        'case "batampos": query = "site:batampos.co.id"; break;',
        'case "batampos": query = "site:batampos.co.id"; break;\n           case "infoloker": query = "lowongan kerja terbaru"; break;'
    );
}

fs.writeFileSync('src/services/whatsapp.ts', code, 'utf8');
console.log("Patched whatsapp.ts successfully");
