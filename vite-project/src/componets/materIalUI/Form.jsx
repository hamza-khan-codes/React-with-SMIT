import { Box, Typography, TextField } from "@mui/material"

export default function Form() {
  return (
      <>
          <Box sx={{maxWidth:420,border:"1px solid red"}} >
              <Typography variant="h5">
                   Form MUI 
              </Typography>
              <TextField
                  label="Enter Your Name"
                  fullWidth
              >
                  
              </TextField>
          </Box>
    </>
  )
}
