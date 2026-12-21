class ListNode {
    constructor(value) {
        this.value = value
        this.next = null
    }

}



class LinkedList {
    constructor() {
        this.head = null
        this.tail = null
        this.size = 0
    }
    append(value) {
        const node = new ListNode(value)
        console.log(this)
        if (this.head === null) {
            this.head = node
            this.tail = node
        } else {
            this.tail.next = node
            this.tail = node
        }
        this.size += 1
        return node
    }

    printAllValue() {
        let current = this.head
        while (current !== null) {
            console.log(current.value)
            current = current.next
        }
    }
}


const list = new LinkedList()
list.append(10)
list.append(20)
list.append(30)


console.log(list.head === list.tail)

console.log(list.head.next === list.tail)

console.log(list.head.next.next === list.tail)

list.tail.value = 100

console.log(list.head.next.next.value)




// console.log(first.value)  // 10

// console.log(first.next.value)  // 20

// console.log(first.next.next.value) // 30

// console.log(first.next.next.next)  // null


// printAllValue(first)