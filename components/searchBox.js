import Paper from '@mui/material/Paper';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';

function SearchBox (props){

  return (
    <>
    <Paper sx={{ p: '2px 4px', display: 'flex', alignItems: 'center', maxWidth: 600, width: '100%', margin: 'auto' }}>
      <form onSubmit={props.handleSubmit} style={{"width": "100%", "display":"flex","padding":"0px"}}>
        <InputBase size="large" required={true}  fullWidth sx={{ m: 1, flex: 1 }} placeholder="Enter a keyword..." inputProps={{ 'aria-label': 'Enter a keyword' }} name="name" />
        <IconButton type="submit" sx={{ p: '10px' }} aria-label="search">
          <SearchIcon />
        </IconButton>
        </form>
    </Paper>
    </>
  )
}

export default SearchBox;
