const axios = require('axios');
async function testApi() {
  try {
    const base64 = 'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==';
    const res = await axios.post('https://aryadytm-remove-photo-background.hf.space/run/predict', {
      data: ["data:image/png;base64," + base64]
    });
    console.log("Success!", res.data.data[0].substring(0, 50));
  } catch (e) {
    console.log("Failed:", e.message, e.response?.data?.toString());
  }
}
testApi();
