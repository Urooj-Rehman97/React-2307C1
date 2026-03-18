import React, { useState } from 'react'
import Card from '@mui/material/Card'
import { CardContent } from '@mui/material'
import IconButton from '@mui/material/IconButton'
import AddIcon from '@mui/icons-material/Add'
import Button from '@mui/material/Button'
import Delete from '@mui/icons-material/Delete'
import CardActions from '@mui/material/CardActions'

const UseStateComponent = () => {
    const [count, setCount] = useState(0)
    const [color, setColor] = useState("primary")
    const [disable, setdisable] = useState(false)

    function custom() {
        setColor("success")
        setdisable(true)
    }
    function increment() {
        setCount(count + 1)
    }

    function decrement() {
        setCount(count - 1)
    }
    return (
        <div>

            <Card
                sx={{ maxWidth: 400 }}
                variant="outlined"
            >
                <CardContent>
                    <div>{count}</div>
                    <CardActions disableSpacing>
                        <IconButton
                            color="success"
                            size='large'
                            onClick={increment}
                        >
                            <AddIcon />
                        </IconButton>
                        <IconButton
                            color='warning'
                            size='large'
                            onClick={decrement}
                        >
                            <Delete />
                        </IconButton>
                    </CardActions>
                    {/* <button onClick={increment}>Increment</button>  */}
                    {/* <button onClick={decrement}>Decrement</button> */}
                </CardContent>

            </Card>

            <div>
                <Button
                    color={color}
                    variant="contained"
                    disabled={disable}
                    onClick={custom}
                >
                    Click Here
                </Button>
            </div>

        </div>
    )
}

export default UseStateComponent
