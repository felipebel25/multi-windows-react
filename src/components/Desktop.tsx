import { Box, Button, IconButton, Paper, Stack, Typography, useMediaQuery } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close'
import { Rnd } from 'react-rnd'
import { useWindowStore } from '../store/windows'
import { useMemo, useState } from 'react'
import { useTheme } from '@mui/material/styles'

export function Desktop() {
  const { windows, bringToFront, updateWindowRect, removeWindow, addWindow } = useWindowStore()
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const [activeId, setActiveId] = useState<string | null>(null)

  const orderedWindows = useMemo(() => [...windows].sort((a, b) => a.zIndex - b.zIndex), [windows])
  const activeWindowId = useMemo(() => {
    if (activeId && windows.find((w) => w.id === activeId)) return activeId
    return orderedWindows.length ? orderedWindows[orderedWindows.length - 1].id : null
  }, [activeId, orderedWindows, windows])
  const activeWindow = useMemo(() => windows.find((w) => w.id === activeWindowId) ?? null, [windows, activeWindowId])


  return (
    <Box sx={{ position: 'fixed', inset: 0, bgcolor: 'background.default' }}>
      <Stack direction="row" spacing={1} sx={{ position: 'absolute', top: 8, left: 8, zIndex: 9999 }}>
        <Button
          variant="contained"
          size="small"
          onClick={() =>
            addWindow({
              title: 'Docs',
              x: 80,
              y: 80,
              width: 520,
              height: 360,
              children: (
                <Box sx={{ p: 1 }}>
                  <Typography variant="body2">Lorem ipsum dolor sit amet consectetur adipisicing elit. Corrupti provident enim quos molestias eveniet cumque aut rem! Tempora odio dignissimos deserunt similique, laborum asperiores expedita! Alias at ab in fugiat!</Typography>
                </Box>
              ),
            })
          }
        >
          Open Docs
        </Button>
        <Button
          variant="outlined"
          size="small"
          onClick={() =>
            addWindow({
              title: 'Todo',
              x: 140,
              y: 120,
              width: 420,
              height: 300,
              children: (
                <Box sx={{ p: 1 }}>
                  <ul style={{ paddingLeft: 16, margin: 0 }}>
                    <li>Netflix</li>
                    <li>Paramount</li>
                    <li>Warner Bros</li>
                  </ul>
                </Box>
              ),
            })
          }
        >
          Open Todo
        </Button>
      </Stack>
      {!isMobile && (
        orderedWindows.map((w) => (
          <Rnd
            key={w.id}
            size={{ width: w.width, height: w.height }}
            position={{ x: w.x, y: w.y }}
            onMouseDown={() => bringToFront(w.id)}
            onDragStart={() => bringToFront(w.id)}
            onDragStop={(_, d) => updateWindowRect(w.id, { x: d.x, y: d.y })}
            onResizeStop={(_, __, ref, ___, position) =>
              updateWindowRect(w.id, {
                width: ref.offsetWidth,
                height: ref.offsetHeight,
                x: position.x,
                y: position.y,
              })
            }
            bounds="parent"
            style={{ zIndex: w.zIndex, position: 'absolute' }}
            minWidth={300}
            minHeight={200}
          >
            <Paper elevation={8} sx={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
              <Box
                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  px: 1,
                  py: 0.5,
                  bgcolor: 'grey.900',
                  color: 'grey.100',
                  cursor: 'move',
                }}
                onMouseDown={() => bringToFront(w.id)}
              >
                <Typography variant="subtitle2">{w.title}</Typography>
                <IconButton size="small" color="inherit" onClick={() => removeWindow(w.id)}>
                  <CloseIcon fontSize="small" />
                </IconButton>
              </Box>
              <Box sx={{ p: 2, flex: 1 }}>{w.children ?? `Content for ${w.title}`}</Box>
            </Paper>
          </Rnd>
        ))
      )}

      {isMobile && (
        <Paper elevation={0} sx={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column' }}>
          <Box sx={{ display: 'flex', gap: 1, overflowX: 'auto', p: 1, bgcolor: 'grey.900' }}>
            {orderedWindows.map((w) => (
              <Button
                key={w.id}
                onClick={() => setActiveId(w.id)}
                size="small"
                variant={w.id === activeWindowId ? 'contained' : 'text'}
                sx={{ flexShrink: 0 }}
              >
                {w.title}
              </Button>
            ))}
          </Box>
          {activeWindow ? (
            <Box sx={{ flex: 1, position: 'relative' }}>
              <Paper elevation={2} sx={{ position: 'absolute', inset: 8, display: 'flex', flexDirection: 'column' }}>
                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', px: 1, py: 0.5, bgcolor: 'grey.800', color: 'grey.100' }}>
                  <Typography variant="subtitle2">{activeWindow.title}</Typography>
                  <IconButton size="small" color="inherit" onClick={() => removeWindow(activeWindow.id)}>
                    <CloseIcon fontSize="small" />
                  </IconButton>
                </Box>
                <Box sx={{ p: 1, flex: 1, overflow: 'auto' }}>
                  {activeWindow.children ?? `Content for ${activeWindow.title}`}
                </Box>
              </Paper>
            </Box>
          ) : (
            <Box sx={{ p: 2, color: 'text.secondary' }}>No windows open. Use the buttons to open one.</Box>
          )}
        </Paper>
      )}
    </Box>
  )
}

export default Desktop


