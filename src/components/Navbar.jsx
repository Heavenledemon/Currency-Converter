import React from 'react'

const Nav = [
    {
        img: 'https://i.pinimg.com/originals/ca/b3/dd/cab3dd8baecb89459a6e4bf6e5b9e98e.gif',
        name: 'USA'
    },
    {
        img: 'https://i.pinimg.com/originals/10/d6/94/10d6947819d3a0ae5bf6060da719fcc6.gif',
        name: 'India'
    },
    {
        img: 'https://i.pinimg.com/originals/44/12/f8/4412f8e172ab95b7cfefba723c9321dd.gif',
        name: 'Europe'
    },
    {
        img: 'https://i.pinimg.com/originals/47/da/22/47da22badc41d37c2079f542c37f409b.gif',
        name: 'UK'
    },
    {
        img: 'https://i.pinimg.com/originals/04/7c/3e/047c3e192e155f7d2fa88a8438648c46.gif',
        name: 'Japan'
    },
    {
        img: 'https://i.pinimg.com/originals/3d/09/fc/3d09fcca64d88fe7dfeecd80280b51e8.gif',
        name: 'South Korea'
    }
]

const Navbar = () => {
    return (
        <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", padding: "20px", borderRadius: "10px", marginLeft: "auto", marginRight: "auto" }}>
            {
                Nav.map((item, index) => {
                    return (
                        <div key={index} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
                            <img src={item.img} alt={item.name} style={{ width: "80px", height: "80px", borderRadius: "50%" }} />
                            <p>{item.name}</p>
                        </div>
                    )
                })
            }

        </div>
    )
}

export default Navbar