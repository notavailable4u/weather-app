import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { createElement } from 'react'
import SearchForm from '../SearchForm'

afterEach(cleanup)

describe('SearchForm', () => {
  it('renders the search input and submit button', () => {
    render(createElement(SearchForm, { search: vi.fn() }))

    expect(
      screen.getByPlaceholderText('Search for a city, e.g., New York'),
    ).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Search' })).toBeTruthy()
  })

  it('triggers the search action when submitted', async () => {
    const search = vi.fn()
    render(createElement(SearchForm, { search }))

    fireEvent.change(
      screen.getByPlaceholderText('Search for a city, e.g., New York'),
      { target: { value: 'Chicago' } },
    )
    fireEvent.click(screen.getByRole('button', { name: 'Search' }))

    await waitFor(() => expect(search).toHaveBeenCalledTimes(1))
    expect(search.mock.calls[0][0].get('query')).toBe('Chicago')
  })
})


