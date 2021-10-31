import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';

function SearchBox (props){

  return (
    <Paper sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', maxWidth: 400, width: '90%', margin: 'auto' }}>
      <form onSubmit={props.handleSubmit} style={{"width": "100%", "display":"flex","padding":"0px"}}>
        <IconButton sx={{ p: '10px' }} aria-label="menu">
          <MenuIcon />
        </IconButton>
        <InputBase required="true"  sx={{ ml: 1, flex: 1 }} placeholder="Enter Keyword..." inputProps={{ 'aria-label': 'search google maps' }} name="name" />
        <IconButton type="submit" sx={{ p: '10px' }} aria-label="search">
          <SearchIcon />
        </IconButton>
        </form>
    </Paper>
  )
}

export default SearchBox;
