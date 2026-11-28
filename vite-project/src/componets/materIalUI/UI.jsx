import React from 'react'
import { Typography, Button } from "@mui/material"
// import EmailIcon from '@mui/icons-material/Email';
export default function UI() {
    return (
        <>
            <Typography variant='h6' color='text.secondary'>
                Welcome to mui
            </Typography>
            <Typography variant='body1'>
                Mui Comp
            </Typography>
            <Button variant='text'>
                Text Button
            </Button>
            <Button variant='contained' startIcon={"lj"}>
                New Button
        </Button>
            <Button variant='outlined'>
                New Button
            </Button>
        </>
    )
}
