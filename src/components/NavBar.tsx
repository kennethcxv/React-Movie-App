
import AppBar from '@mui/material/AppBar';
import ToolBar from "@mui/material/Toolbar"
import Typography from "@mui/material/Typography"
import TextField from "@mui/material/TextField"


const NavBar = () => {
  return (
    <>
        <AppBar>
          <ToolBar sx={{display:"flex", }}>
            <Typography sx={{mr:5,ml:5, cursor:"pointer"}}>TMBD</Typography>
            <TextField sx={{mr:5,ml:5}}variant="filled" label="Search your favorite movies"/>
            <Typography sx={{mr:5,ml:5, cursor:"pointer"}}>nav links</Typography>
          </ToolBar>
        </AppBar>
    </> 
  )
}

export default NavBar