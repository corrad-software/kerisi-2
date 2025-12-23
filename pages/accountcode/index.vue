<script setup>
definePageMeta({
  title: "Account Code",
  middleware: ["auth"],
  requiresAuth: true,
  breadcrumb: [
    {
      name: "Dashboard",
      path: "/dashboard",
    },
    {
      name: "Account Code",
      path: "/accountcode",
    },
  ],
});

// Filter state
const filters = ref({
  fundType: "E01 - ZAKAT",
  accountType: "",
  accountClass: "",
  accountCode: "",
});

// Table data
const accountCodeList = ref([
  {
    no: 1,
    accountCode: "A0552102",
    accountCodeDescription: "KUMPULAN WANG WAKAF",
    accountLevel: 5,
    accountType: "ASET",
    accountClass: "ASSET",
    fundType: "E01 - ZAKAT",
    statementItem: "BS",
    accountStatus: "ACTIVE",
  },
  {
    no: 2,
    accountCode: "L0112102",
    accountCodeDescription: "KUMPULAN WANG WAKAF",
    accountLevel: 5,
    accountType: "LIABILITI",
    accountClass: "LIABILITY",
    fundType: "E01 - ZAKAT",
    statementItem: "BS",
    accountStatus: "ACTIVE",
  },
]);

// Search function
const handleSearch = () => {
  // Implement search logic here
  console.log("Searching with filters:", filters.value);
};

// Download functions
const downloadCSV = () => {
  // Implement CSV download logic here
  console.log("Downloading CSV");
};

const downloadPDF = () => {
  // Implement PDF download logic here
  console.log("Downloading PDF");
};
</script>

<template>
  <div class="space-y-6">
    <LayoutsBreadcrumb />

    <!-- Top Filter Section -->
    <rs-card>
      <template #header>
        <div class="text-lg font-semibold">Top Filter</div>
      </template>
      <template #body>
        <div class="space-y-4">
          <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm font-medium mb-2">Fund Type:</label>
              <FormKit
                v-model="filters.fundType"
                type="text"
                placeholder="Select Fund Type"
                outer-class="mb-0"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Account Type:</label>
              <FormKit
                v-model="filters.accountType"
                type="text"
                placeholder="Select Account Type"
                outer-class="mb-0"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Account Class:</label>
              <FormKit
                v-model="filters.accountClass"
                type="text"
                placeholder="Select Account Class"
                outer-class="mb-0"
              />
            </div>
            <div>
              <label class="block text-sm font-medium mb-2">Account Code:</label>
              <FormKit
                v-model="filters.accountCode"
                type="text"
                placeholder="Enter Account Code"
                outer-class="mb-0"
              />
            </div>
          </div>
          <div class="flex gap-3 pt-2">
            <rs-button @click="downloadCSV">
              <Icon name="material-symbols:download" class="mr-1" size="1rem" />
              Download CSV
            </rs-button>
            <rs-button @click="downloadPDF">
              <Icon name="material-symbols:download" class="mr-1" size="1rem" />
              Download PDF
            </rs-button>
            <rs-button @click="handleSearch">
              <Icon name="material-symbols:search" class="mr-1" size="1rem" />
              Search
            </rs-button>
          </div>
        </div>
      </template>
    </rs-card>

    <!-- List of Account Code Section -->
    <rs-card>
      <template #header>
        <div class="text-lg font-semibold">List of Account Code</div>
      </template>
      <template #body>
        <rs-table
          :data="accountCodeList"
          :options="{
            variant: 'primary',
            striped: false,
            bordered: false,
            borderless: true,
          }"
          :optionsAdvanced="{
            sortable: true,
            filterable: false,
            responsive: false,
            outsideBorder: false,
          }"
          advanced
          :pageSize="10"
        >
          <template v-slot:no="data">
            {{ data.value.no }}
          </template>
          <template v-slot:accountCode="data">
            {{ data.value.accountCode }}
          </template>
          <template v-slot:accountCodeDescription="data">
            <span class="bg-yellow-200 dark:bg-yellow-900 px-2 py-1 rounded">
              {{ data.value.accountCodeDescription }}
            </span>
          </template>
          <template v-slot:accountLevel="data">
            {{ data.value.accountLevel }}
          </template>
          <template v-slot:accountType="data">
            {{ data.value.accountType }}
          </template>
          <template v-slot:accountClass="data">
            {{ data.value.accountClass }}
          </template>
          <template v-slot:fundType="data">
            {{ data.value.fundType }}
          </template>
          <template v-slot:statementItem="data">
            {{ data.value.statementItem }}
          </template>
          <template v-slot:accountStatus="data">
            {{ data.value.accountStatus }}
          </template>
        </rs-table>
      </template>
    </rs-card>
  </div>
</template>
    