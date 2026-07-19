const axios = require('axios');
async function testApi() {
  try {
    const base64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    const res = await axios.post('https://aryadytm-remove-photo-background.hf.space/api/predict', {
      data: ["data:image/png;base64," + base64]
    });
    console.log("Success!", typeof res.data.data[0]);
  } catch (e) {
    console.log("Failed:", e.message, e.response?.data?.toString());
  }
}
testApi();
