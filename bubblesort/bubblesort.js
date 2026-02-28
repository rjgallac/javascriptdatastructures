class BubbleSort {
    constructor(array) {
        this.array = array;
    }

    sort() {
        const n = this.array.length;
        
        for (let i = 0; i < n - 1; i++) {
            for (let j = 0; j < n - i - 1; j++) {
                if (this.array[j] > this.array[j + 1]) {
                    // Swap
                    [this.array[j], this.array[j + 1]] = [this.array[j + 1], this.array[j]];
                }
            }
        }
        
        return this.array;
    }

    print() {
        console.log(this.array);
    }
}

export { BubbleSort };
