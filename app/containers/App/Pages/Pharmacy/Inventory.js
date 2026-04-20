import React, { useMemo, useState } from 'react';
import BlankPage from '../BlankPage';
import InventoryGrid from '../../shared/components/InventoryGrid/InventoryGrid';
import inventoryData, { inventoryCategoryOptions } from '../../shared/components/InventoryGrid/inventoryData';

function Inventory() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchValue, setSearchValue] = useState('');

  const filteredItems = useMemo(() => {
    const normalizedQuery = searchValue.trim().toLowerCase();

    return inventoryData.filter((item) => {
      const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesSearch = normalizedQuery.length === 0
        || item.name.toLowerCase().includes(normalizedQuery)
        || item.description.toLowerCase().includes(normalizedQuery)
        || item.category.toLowerCase().includes(normalizedQuery);

      return matchesCategory && matchesSearch;
    });
  }, [searchValue, selectedCategory]);

  return (
    <BlankPage
      title="Inventory"
      entity="inventory"
      showDepartmentFilter
      departmentOptions={inventoryCategoryOptions}
      selectedDepartment={selectedCategory}
      onDepartmentChange={setSelectedCategory}
      showSearchBox
      searchValue={searchValue}
      onSearchChange={setSearchValue}
    >
      <InventoryGrid items={filteredItems} />
    </BlankPage>
  );
}

export default Inventory;