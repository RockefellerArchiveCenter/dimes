import Pagination from 'react-js-pagination'
import { t } from '@lingui/core/macro'
import MaterialIcon from '../MaterialIcon'
import './styles.scss'

export const SearchPagination = props => (
  <nav aria-label={t({
    comment: 'Accessible label for the search results pagination',
    message: 'Pagination'
  })}>
    <Pagination
      activePage={Math.ceil((props.offset || 0) / props.pageSize) + 1}
      itemsCountPerPage={props.pageSize}
      totalItemsCount={props.pageCount * props.pageSize}
      pageRangeDisplayed={5}
      ellipsis
      hideFirstLastPages
      onChange={props.handlePageClick}
      // Previous/next on the first/last page point outside the results; without a URL they fall back to '#'.
      getPageUrl={page => page >= 1 && page <= props.pageCount ? props.hrefBuilder(page) : undefined}
      prevPageText={<MaterialIcon icon='keyboard_arrow_left' />}
      prevPageAriaLabel={t({
        comment: 'Accessible label for the previous page pagination button',
        message: 'Previous page'
      })}
      nextPageText={<MaterialIcon icon='keyboard_arrow_right' />}
      nextPageAriaLabel={t({
        comment: 'Accessible label for the next page pagination button',
        message: 'Next page'
      })}
      // react-js-pagination replaces ':page' with each page number; translators see "Page {page}".
      pageAriaLabel={t({
        comment: 'Accessible label for a page number link in the search results pagination',
        message: `Page ${{ page: ':page' }}`
      })}
      innerClass='pagination__list'
      itemClass='pagination__page'
      itemClassPrev='pagination__button'
      itemClassNext='pagination__button'
      activeClass='page__active'
    />
  </nav>
)
