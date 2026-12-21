
// const execute = (operation) => {


//     // (num) => {
//     //     return num * 2
//     // }
//     const value = 10
//     const result = operation(value)

//     return result

// }

// const createAddress = (value) => {

//     return execute((num) => {
//         return num * 2
//     })
// }

// console.log(createAddress())








const buildCategoryTree = (categories) => {

    const categoryMap = new Map()

    const roots = []

    // First loop
    for (const category of categories) {

        categoryMap.set(category.id, {
            ...category,
            children: []
        })

    }


    // Second loop
    for (const category of categoryMap.values()) {
        if (category.parent_id === null) {

            roots.push(category)

        } else {

            const parent = categoryMap.get(
                category.parent_id
            )

            if (parent) {
                parent.children.push(category)
            }

        }
    }
    console.log(categoryMap)
    return roots
}
const categories = [
    { id: 1, parent_id: null },
    { id: 2, parent_id: 1 },
    { id: 3, parent_id: 1 },
    { id: 4, parent_id: 2 },
    { id: 5, parent_id: null },
    { id: 6, parent_id: 5 },
    { id: 7, parent_id: 5 },
    { id: 8, parent_id: null }
]


// const tree = buildCategoryTree(categories)
// console.log(tree)



const newCatgories = [
    { id: 1, parent_id: null },
    { id: 2, parent_id: 1 },
    { id: 3, parent_id: 2 },
    { id: 3, parent_id: 1 },

]


function makeTree(newCatgories) {

    const allCategories = newCatgories.map(category => ({ ...category, children: [] }))
    let root = []

    for (const category of allCategories) {
        if (category.parent_id === null) root.push(category)
        else {
            const parent = allCategories.find(item => item.id === category.parent_id)
            if (parent) parent.children.push(category)
        }
    }
    return root
}


console.log(makeTree(newCatgories))