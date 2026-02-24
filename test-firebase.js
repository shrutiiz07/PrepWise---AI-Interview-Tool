const admin = require('firebase-admin');

// Initialize Firebase Admin SDK
const serviceAccount = {
  projectId: "PrepWise-b4896",
  clientEmail: "firebase-adminsdk-fbsvc@PrepWiseb4896.iam.gserviceaccount.com",
  privateKey: "-----BEGIN PRIVATE KEY-----\nMIIEvQIBADANBgkqhkiG9w0BAQEFAASCBKcwggSjAgEAAoIBAQDX5X/QvUihRWMz\nHuvejo+R4u/KnVkjScUR8R02cXP/irA8V5PDnyRCCDDWs3nv1hXnmtlghhNlTWIN\ndqvzFSwK/ZnlSmYs86jMrFwUzrtOybV+G8Kigo/eYMcFKWp3SErrBtoLP6Z/197y\nKfqseMS3MoIFiO4PiPFrUy+h0ygrg8Y/Af2jhPZV4Gs6EZjcJxTqhDRUAcT1JF0o\nluvMzL4zPuYqCsgSMAyjdnMzjCPCXg+KDxyt2AWxr4a5+lHZr7sx3SFf8CB1LfRf\nLtlUyY2DthgFn2bKbEC6x6dNjD1KGUDymJN/H/jhe9UpbCzSaamU22geFZK/ga39\ne0goMagFAgMBAAECggEADwG7bHDtHpP3j6sHe1ZpTttEI+SOOLMiQRDDi9BU3zn5\nQucrKibCoFoNkQLz3R1Xs5wHyPCQ4mf/rTlm6DQ8IJMc/SXlK8c6YBMJVIND3E0O\nMfLv3hgZXtGsdnn460vUX06q3dYhtpMKAscIZFrXAPfrDJjxGUCBgskLD3fMEULM\ngJhcrsoZbeNcfpGkDtrv1Yu0fnZl6pqtxpeOcB5+O17w1tzTgpsaccDTTrCFbyXw\ncoEnSI2n4wJBfxzRhHLTsisQxI7qtdTtYAmuZF3czkpFVpmDm2Y1Io4XZeFY2rjS\nLsMPDs46+3LaAdX/LYKNPFZ0M3MdAUI6T2/AilXcaQKBgQDwzCDL4pNCV3blYUCo\nA9Qes7jjt/RcFZY5bzyGDlPQ2nQR9Kcn5nZcowObebyQ2mH+wF6EHpOundjQ6kHa\nDs1P9IjU9j5r2bdCwcFq6CdI07Hp+r7R7dt070LhRKFDW0nTd66IZIUvEYPmBudL\nrrodKRx3x7odDeqNdtSlmFMESQKBgQDlhul+8N5vHHmobj7NnB03s/wH1t0etkhd\nJr64nXmC81G3tri4Ma9o97ffVcCsu7Cdr5N4RIKFR+DaelXP0IWyA9um8/v0W6T4\nOm3LvvF30qJKs2axZ7Neh2ZpQ8swQKkUJCf6TKCF4Qr99KEi5g/37oAkMGNUcRYy\nwd6YJFVN3QKBgFlpgrgSTtnwfk6YORjqKwand3zfHpZe0aRMAK5KfabspvLP5I21\nTrgBM+K0ZmdnH8InjjEC5ZWOOScCBSfCHUyWIYTqVq1Xb2wTZA2dXJD3QnX+TILJ\nDpcyDKR3BmZrbFNgemdc4/NhTpfIcnQw0hzn2hFEEYCeXTzgJf/DOvg5AoGBAMab\n8A301TSmGiuBgfyemrWpm2sZJGs/5ewc66mKMiv66fojNUHFVHhq6gNqC3gsTM6V\nr/DAr4Qux0Wl1/0j/ZwlNHsJ4jn21xAoVvuXtRAvBlnHVRQrnI0ucpKho/+T4/pW\nsvUmOzy9l6padNhi5OxvxxgJetoFpOS01y0lO19NAoGAcJKmSBZbor1Ak8Gc79UN\nd9MvBW0YC4572NG0r4YqoQ6nD+CHX8aVVYn8Xo7c+9K6bSw+k0a//Jm5cUIdrxkk\nu92WH0i6jsaOWUJ5GjKX8l9XhvEHkDkWIdi13sW88nf0iViWvaUmXKCdfIlZzrXn\nx1HD8tObM+Ll/2diq6aSEFo=\n-----END PRIVATE KEY-----\n"
};

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount)
});

const db = admin.firestore();

async function testFirebaseConnection() {
  try {
    console.log('Testing Firebase Admin SDK connection...');
    
    // Test 1: Check if we can access Firestore
    console.log('1. Testing Firestore access...');
    const testDoc = db.collection('test').doc('connection-test');
    await testDoc.set({
      test: true,
      timestamp: admin.firestore.FieldValue.serverTimestamp()
    });
    console.log('✅ Firestore write successful');
    
    // Test 2: Read the document back
    const doc = await testDoc.get();
    console.log('✅ Firestore read successful');
    
    // Test 3: Clean up test document
    await testDoc.delete();
    console.log('✅ Firestore delete successful');
    
    // Test 4: Test users collection specifically
    console.log('2. Testing users collection...');
    const testUserDoc = db.collection('users').doc('test-user');
    await testUserDoc.set({
      name: 'Test User',
      email: 'test@example.com',
      createdAt: new Date().toISOString()
    });
    console.log('✅ Users collection write successful');
    
    // Clean up test user
    await testUserDoc.delete();
    console.log('✅ Test user cleaned up');
    
    console.log('\n🎉 All Firebase tests passed! Your configuration is working correctly.');
    
  } catch (error) {
    console.error('❌ Firebase test failed:', error);
    console.error('Error details:', {
      code: error.code,
      message: error.message
    });
    
    if (error.code === 'permission-denied') {
      console.log('\n💡 This is likely a Firestore security rules issue.');
      console.log('Please check your Firestore security rules in the Firebase Console.');
    }
  } finally {
    process.exit(0);
  }
}

testFirebaseConnection(); 