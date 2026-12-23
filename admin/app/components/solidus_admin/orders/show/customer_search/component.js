import { Controller } from "@hotwired/stimulus"

export default class extends Controller {
  static values = { customersUrl: String }

  async search({ detail: { query, controller } }) {
    const url = new URL(this.customersUrlValue, window.location.origin)
    url.searchParams.set("q[name_or_variants_including_master_sku_cont]", query)

    const results = await (await fetch(url)).text()

    // Responses can arrive out of order, only show the ones for the current query
    if (controller.query === query) controller.resultsValue = results
  }

  submit(event) {
    event.detail.resultTarget.querySelector("form").submit()
  }
}
