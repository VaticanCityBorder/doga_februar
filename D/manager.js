class Manager {
    #addCallback;

    constructor() {

    }
        
    set addCallback(callback) {
        this.#addCallback = callback;
    }
}
