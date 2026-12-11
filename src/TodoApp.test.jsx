import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, it, expect } from 'vitest'
import TodoApp from './TodoApp'

const addTodo = async (user, text) => {
  await user.type(screen.getByPlaceholderText('Add a todo'), text)
  await user.click(screen.getByRole('button', { name: 'Add' }))
}

describe('TodoApp', () => {
  it('shows empty state initially', () => {
    render(<TodoApp />)
    expect(screen.getByText('No todos yet')).toBeInTheDocument()
  })

  it('adds a todo and clears the input', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await addTodo(user, 'Learn Vitest')

    expect(screen.getByText('Learn Vitest')).toBeInTheDocument()
    expect(screen.getByPlaceholderText('Add a todo')).toHaveValue('')
    expect(screen.queryByText('No todos yet')).not.toBeInTheDocument()
  })

  it('does not add an empty or whitespace-only todo', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)

    await addTodo(user, '   ')

    expect(screen.getByText('No todos yet')).toBeInTheDocument()
  })

  it('toggles a todo as done', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    await addTodo(user, 'Write tests')

    const checkbox = screen.getByRole('checkbox')
    expect(checkbox).not.toBeChecked()

    await user.click(checkbox)
    expect(checkbox).toBeChecked()
  })

  it('deletes a todo', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    await addTodo(user, 'Temporary task')

    await user.click(screen.getByRole('button', { name: 'Delete Temporary task' }))

    expect(screen.queryByText('Temporary task')).not.toBeInTheDocument()
    expect(screen.getByText('No todos yet')).toBeInTheDocument()
  })

  it('handles multiple todos independently', async () => {
    const user = userEvent.setup()
    render(<TodoApp />)
    await addTodo(user, 'First')
    await addTodo(user, 'Second')

    await user.click(screen.getAllByRole('checkbox')[0])

    expect(screen.getAllByRole('checkbox')[0]).toBeChecked()
    expect(screen.getAllByRole('checkbox')[1]).not.toBeChecked()
  })
})
