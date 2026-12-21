const mediaTree = {
    name: "media",
    children: [
        {
            name: "images",
            children: [
                {
                    name: "events",
                    children: [
                        {
                            name: "birthday",
                            children: [
                                { name: "cake.png", children: [] },
                                { name: "party.jpg", children: [] },
                            ],
                        },
                    ],
                },
                {
                    name: "wallpapers",
                    children: [
                        { name: "nature.jpg", children: [] },
                        { name: "city.png", children: [] },
                    ],
                },
            ],
        },
        {
            name: "music",
            children: [
                {
                    name: "rock",
                    children: [{ name: "song1.mp3", children: [] }],
                },
            ],
        },
        {
            name: "videos",
            children: [],
        },
    ],
};



const sampleTree = {
    name: "media",
    children: [
        {
            name: "images",
            children: [
                { name: "cake.png", children: [] },
                { name: "party.jpg", children: [] },
            ],

        },
        {
            name: "music",
            children: [
                {
                    name: "rock",
                    children: [{ name: "song1.mp3", children: [] }],
                },
            ],
        },
        {
            name: "videos",
            children: [],
        },
    ],
};


// function writeName(mediaTree) {
//     console.log(mediaTree.name)
//     for (const child of mediaTree.children) {
//         writeName(child)

//     }
// }


// writeName(mediaTree)


// find total number of nodes
// function countNodes(mediaTree) {
//     let count = 1
//     for (const child of mediaTree.children) {
//         count += countNodes(child)
//     }

//     return count
// }


// console.log(countNodes(mediaTree))



//  Print Only Leaf Nodes
// Print names of nodes that have no children

// function printLeafNodes(node) {

//     for (const child of node.children) {
//         if (child.children.length === 0) {
//             console.log(child.name)
//         }
//         else printLeafNodes(child)
//     }
// }

// printLeafNodes(sampleTree)


// function leafNodeCount(node) {
//     let count = 0
//     for (const child of node.children) {
//         if (child.children.length === 0) {
//             count++
//         }
//         else count += leafNodeCount(child)
//     }
//     return count
// }

// console.log(leafNodeCount(sampleTree))

// function depthCount(node) {
//     let maxDepth = 0
//     let depth = 0
//     depth++
//     for (const child of node.children) {
//         depth += depthCount(child)
//         if (depth > maxDepth) maxDepth = depth
//     }

//     return maxDepth
// }

// console.log(depthCount(mediaTree))

// function heightOfTree(node) {
//     let maxHeight = 0
//     for (const child of node.children) {

//         const height = 1 + heightOfTree(child)
//         if (height > maxHeight) maxHeight = height
//     }

//     return maxHeight
// }

// console.log(heightOfTree(sampleTree))




// DOM 

// function printDOMTagName(node, depth = 0) {
//     console.log('  '.repeat(depth), node.localName)


//     for (const child of node.children) {
//         printDOMTagName(child, depth + 1)
//     }
// }


// printDOMTagName(document.documentElement)



// function totalDOMElement(node) {
//     let count = 1


//     for (const child of node.children) {
//         count += totalDOMElement(child)
//     }

//     return count
// }


// const totalElement = totalDOMElement(document.documentElement)

// console.log(totalElement)


// function countNodesHavingChildren(node) {
//     if (node.children.length > 0) console.log(node.name)

//     for (const child of node.children) {
//         countNodesHavingChildren(child)
//     }
// }

// countNodesHavingChildren(sampleTree)




//check node exists
// function isNodeExists(node, target) {
//     if (node.name === target) return true
//     for (const child of node.children) {
//         const result = isNodeExists(child, target)
//         if (result === true) return true
//     }

//     return false
// }

// console.log(isNodeExists(sampleTree, 'videos'))




// Print the Path to a Given File
// function printPath(node, target) {

//     let currentnode = node.name
//     if (currentnode === target) return currentnode
//     for (const child of node.children) {

//         const result = printPath(child, target)
//         if (result) {
//             return currentnode + '->' + result
//         }
//     }

//     return false
// }


// console.log(printPath(sampleTree, 'song1.mp3')) 


// DOM: Find the Maximum DOM Depth of the Page
// Input: document.body
// Maximum nesting depth

function domDepth(node, indent = 0) {
    let maxDepth = 0
    console.log('  '.repeat(indent), node.localName)
    for (const child of node.children) {
        const depth = 1 + domDepth(child, indent + 1)
        if (depth > maxDepth) maxDepth = depth
    }
    return maxDepth
}


console.log(domDepth(document.documentElement))

// console.log(domDepth(sampleTree))


//  DOM: Check If an Element With Given ID Exists
// Input: document.body, id = "app"
// true or false
// Constraint: manual recur


function checkElementWithId(node, name, id) {
    if (node.localName === name && node.id === id) return true
    for (const child of node.children) {
        const result = checkElementWithId(child, name, id)
        if (result) return true
    }


    return false
}


document.body.id = 'app'
const res = checkElementWithId(document.documentElement, 'body', 'app')
console.log(res)