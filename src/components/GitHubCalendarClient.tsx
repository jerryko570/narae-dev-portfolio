'use client'

import { GitHubCalendar } from 'react-github-calendar'

export function GitHubCalendarClient({ username }: { username: string }) {
  return (
    <GitHubCalendar
      username={username}
      colorScheme="dark"
      blockSize={11}
      blockMargin={3}
      fontSize={12}
      theme={{ dark: ['#161a20', '#1d4a36', '#2c7a55', '#4fbf86', '#7cf5b0'] }}
      errorMessage="GitHub 잔디를 불러오지 못했어요."
    />
  )
}
