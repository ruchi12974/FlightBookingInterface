import './PackageFlight.css'
import HolidayTabContainer from '../HolidayTabContainer/HolidayTabContainer'
import PackageTabsContainer from '../PackageTabsContainer/PackageTabsContainer'
import SearchFilters from '../SearchFilters/SearchFilters'


function PackageFlight() {
    return (
        <main className="package-flight-main-container">
            <HolidayTabContainer/>
            <PackageTabsContainer/>
            <SearchFilters/>
        </main>
    )
}

export default PackageFlight