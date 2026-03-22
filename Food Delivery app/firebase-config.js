(function () {
    if (!window.firebase) {
        console.warn("Firebase SDK not loaded.");
        window.FoodyFirebase = {
            app: null,
            db: null,
            state: "local",
        };
        return;
    }

    const firebaseConfig = {
        apiKey: "AIzaSyBO8-7UooSCEBhTc2SmZTmsC7IdHnIBI38EY",
        authDomain: "food-delivery-app-2bc0c.firebaseapp.com",
        projectId: "food-delivery-app-2bc0c",
    };

    try {
        const app = firebase.apps.length
            ? firebase.app()
            : firebase.initializeApp(firebaseConfig);

        window.FoodyFirebase = {
            app,
            db: typeof firebase.firestore === "function" ? firebase.firestore() : null,
            state: typeof firebase.firestore === "function" ? "firebase" : "local",
        };
    } catch (error) {
        console.warn("Firebase initialization failed. Continuing with local auth.", error);
        window.FoodyFirebase = {
            app: null,
            db: null,
            state: "local",
        };
    }
})();
