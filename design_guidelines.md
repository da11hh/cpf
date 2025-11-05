# Design Guidelines: Sistema de Verificação de Candidatas

## Design Approach

**Selected System**: Material Design with enterprise dashboard patterns
**Justification**: This is an information-dense administrative tool requiring efficiency, clarity, and data management capabilities. Material Design provides robust patterns for tables, filters, and status management while maintaining visual hierarchy in complex interfaces.

## Core Design Principles

1. **Clarity Over Aesthetics**: Prioritize readability and data comprehension
2. **Efficient Workflows**: Minimize clicks to access critical information
3. **Status-First Design**: Make verification status immediately visible
4. **Scannable Data**: Enable quick processing of multiple candidates

## Typography System

**Font Family**: Inter or Roboto via Google Fonts CDN
- **Headers (H1)**: 32px, weight 600 - Page titles
- **Headers (H2)**: 24px, weight 600 - Section headers
- **Headers (H3)**: 18px, weight 600 - Card titles
- **Body**: 14px, weight 400 - Primary content
- **Small/Meta**: 12px, weight 400 - Timestamps, secondary info
- **Status Labels**: 13px, weight 500, uppercase - Status badges

## Layout & Spacing System

**Tailwind Units**: Consistently use 2, 4, 6, 8, 12, 16 for spacing
- Component padding: p-4 to p-6
- Section spacing: mb-8 to mb-12
- Card gaps: gap-4 to gap-6
- Container max-width: max-w-7xl with px-4

**Grid Structure**:
- Dashboard: Single column on mobile, full table on desktop
- Candidate cards: 1 column mobile, 2-3 columns tablet/desktop
- Detail view: 2-column layout (info + process details)

## Status Color System (Non-Negotiable)

- **Aprovada** (Green): #10b981 background, #065f46 text
- **Rejeitada** (Red): #ef4444 background, #991b1b text
- **Revisar** (Yellow): #f59e0b background, #92400e text
- **Processando** (Blue): #3b82f6 background, #1e3a8a text
- **Pendente** (Gray): #6b7280 background, #1f2937 text

Status badges: rounded-full, px-3, py-1, font-medium, uppercase text

## Component Library

### Dashboard Header
- Title with candidate count
- Filter tabs (All, Aprovada, Rejeitada, Revisar, Pendente, Processando)
- Search bar for filtering by name/CPF
- Refresh indicator showing last update time

### Candidate Table/List
- Responsive table with columns: Nome, CPF, Email, Estado, Status, Total Processos, Última Consulta, Ações
- Mobile: Convert to stacked cards with key info visible
- Row actions: View Details, Reverificar buttons
- Hover state on rows for interactivity
- Alternating row backgrounds for scannability

### Status Badge Component
- Pill shape with appropriate background color
- Icon prefix (checkmark, warning, clock, x-mark)
- Always visible, never truncated

### Detail Modal/Panel
- Split layout: Left side = candidate info, Right side = process breakdown
- Process type cards showing counts (Criminais, Trabalhistas, Cíveis)
- Expandable sections for detalhes_processos JSON data
- Motivo_rejeicao prominently displayed if rejected
- Close and Reverificar action buttons

### Process Cards
- Clean card design with border-l-4 colored indicator by type
- Criminal: Red border
- Trabalhista: Orange border  
- Cível: Blue border
- Display: Tribunal, Classe, Data, Status

### Empty States
- Centered content with icon
- "Nenhuma candidata encontrada" message
- Suggestion text based on active filter

### Loading States
- Skeleton loaders for table rows
- Spinner for "Processando" status
- Progress indicator during reverification

## Dashboard Layout Structure

**Main Container**: Full viewport height, flex column
- **Top Bar** (h-16): Logo/title, global actions, user info
- **Filter Bar** (h-14): Status filter tabs, search input
- **Content Area** (flex-1): Table/cards with overflow-y-auto
- **Footer** (h-10): Auto-refresh indicator, pagination

**Responsive Breakpoints**:
- Mobile (<768px): Stacked cards, condensed info
- Tablet (768-1024px): Compact table or 2-column grid
- Desktop (>1024px): Full table with all columns

## Interactive Patterns

**Real-time Updates**:
- Polling indicator (subtle pulse on refresh icon)
- Toast notifications for new candidates
- Smooth row insertion/update animations

**Filtering**:
- Active filter tab highlighted with bottom border
- Clear filters button when filters applied
- Result count updates instantly

**Detail View**:
- Slide-in panel from right (desktop) or full-screen modal (mobile)
- Breadcrumb: Dashboard > Candidate Name
- JSON viewer with syntax highlighting for detalhes_processos

## Accessibility & Usability

- High contrast text (minimum 4.5:1 ratio)
- Focus indicators on all interactive elements
- Keyboard navigation support (Tab, Enter, Escape)
- ARIA labels on status badges and action buttons
- Tooltips on truncated text fields
- Loading announcements for screen readers

## Visual Hierarchy

1. **Status** - Most prominent (color + position)
2. **Name/Identifier** - Primary focus for scanning
3. **Process Counts** - Key metrics, grouped together
4. **Metadata** - Timestamps, secondary details
5. **Actions** - Always accessible but not distracting

## Performance Considerations

- Virtualized scrolling for 100+ candidates
- Lazy load process details on expand
- Debounced search input
- Cached filter results
- Optimistic UI updates for reverification

This design creates a professional, efficient administrative interface that prioritizes data clarity and operational efficiency while maintaining visual consistency through Material Design patterns.