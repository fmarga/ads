import { NavLink } from 'react-router-dom'
import { AppBar, Toolbar, Button } from '@mui/material'

function NavBar() {
    const items = [
        {to: '/', label: 'Home'},
        {to: '/about', label: 'About'},
        {to: '/register', label: 'Register'},
        {to: '/series', label: 'My series'},
    ]
    return(
        <AppBar position="static" sx={{ mb:3 }}>
            <Toolbar sx={{ gap: 1 }}>
                {items.map(item => (
                    <Button
                        key={item.to}
                        component={NavLink}
                        to={item.to}
                        end={item.to === '/'}
                        color="inherit"
                        sx={{ '&.active': { bgcolor: 'rgba(255,255,255,0.16)' } }}
                    >
                        {item.label}
                    </Button>
                ))}
            </Toolbar>
        </AppBar>
    )
}

export default NavBar;