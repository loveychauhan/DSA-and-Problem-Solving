class BSTNode {
    constructor(value) {
        this.value = value
        this.left = null
        this.right = null
    }

    insert(value) {
        if (value === this.value) return
        if (value < this.value) {
            if (this.left === null) {
                this.left = new BSTNode(value)
            } else {
                this.left.insert(value)
            }
        } else {
            if (this.right === null) {
                this.right = new BSTNode(value)
            } else {
                this.right.insert(value)
            }
        } return node
    }


    search(num) {
        if (this.value === num) return true
        if (this.value > num) {
            if (this.left !== null) {

            }
        } else {
            if (this.right !== null) {
                let result = this.right.search(num)
                if (result) return true
            }
        }
        return false
    }
}
const node = new BSTNode(50)

node.insert(40).insert(30).insert(60).insert(70).insert(25)
console.log(node.search(50))
console.log(node.search(25))
console.log(node.search(60))
console.log(node.search(90))
console.log(node.search(70))
