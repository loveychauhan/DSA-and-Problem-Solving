

const binaryTreeStructure = {
    value: 1,
    left: {
        value: 2,
        left: {
            value: 4,
            left: {},
            right: { value: 8, left: {}, right: {} }
        },
        right: { value: 5, left: {}, right: {} }
    },
    right: {
        value: 3,
        left: {
            value: 6,
            left: { value: 9, left: {}, right: {} },
            right: { value: 10, left: {}, right: {} }
        },
        right: { value: 7, left: {}, right: {} }
    }

}


class CreateTree {
    constructor(name) {
        this.name = name
        this.children = []
    }

    add(name) {
        const node = new CreateTree(name)
        this.children.push(node)
        return node
    }
    addMany(...names) {
        return names.map(name => this.add(name))
    }

    search(name) {
        if (name === this.name) return true
        console.log(this)
        for (const child of this.children) {
            const result = child.search(name)
            if (result) return true

        }
        return false
    }
}


const media = new CreateTree('media')
const [music, images, video] = media.addMany('music', 'images', 'video')

const [events, wallpaper] = images.addMany('events', 'wallpaper')
const birthday = events.add('birthday')
birthday.addMany('cake.png', 'party.png')

wallpaper.addMany('city.jpg', 'nature.png')

music.add('rock').add('song1')


console.log(media.search('cake.png'))

