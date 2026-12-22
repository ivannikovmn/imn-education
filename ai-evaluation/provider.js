class ImnEducationProvider {
  id() {
    return 'imn-education-api';
  }

  async callApi(prompt) {
    const token = process.env.IMN_TEST_JWT;

    if (!token) {
      throw new Error('IMN_TEST_JWT is not set');
    }

    const response = await fetch('http://localhost:3040/api/ai/chat', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ prompt })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(`IMN API error ${response.status}: ${data.message || 'Unknown error'}`);
    }

    return {
      output: data.answer
    };
  }
}

module.exports = ImnEducationProvider;
