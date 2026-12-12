import { parseBoolean } from "@/Core/Utils"
import { SchemaField } from "../../../Infrastructure/Server/SchemaField"
import { FormBuilder } from "../../FormBuilder.js"
import { FormElement } from "../FormElement.js"

const $ = jQuery

/**
 *
 */
export class TextFormElement extends FormElement {
  searchType: string
  searchFallback: boolean
  noResultsText: string
  width: string
  declare inputs: { text: HTMLInputElement }

  constructor(
    schemaFieldOptions: SchemaField,
    formBuilder: FormBuilder,
    external: { [key: string]: any },
  ) {
    super(schemaFieldOptions, formBuilder, external)
    this.searchFallback = parseBoolean(schemaFieldOptions.searchFallback)
    this.searchType = schemaFieldOptions.searchType
    this.width =
      this.formBuilder.filtersHide && !this.formBuilder.modal
        ? null
        : schemaFieldOptions.width || "100%"
    this.db_type = "varchar(255)"
    this.typeLabel = "Text"
  }

  setDomElements() {
    super.setDomElements()
    const inputs = this.domElements.main.querySelectorAll<HTMLInputElement>("input")
    this.inputs.text = Array.from(inputs).find((input) => input.name === this.name) ?? inputs[0]
    if (this.inputs.text && this.filtersMode && this.filterOperator) {
      this.inputs.text.type = "number"
      this.inputs.text.step = "any"
    }
  }

  getSchema(): { [p: string]: any } {
    const schema = super.getSchema()
    schema.searchType = this.searchType
    return schema
  }

  setEventHandlers() {
    super.setEventHandlers()
    $(this.inputs.text).on("change keyup paste", (e) => {
      this.setValue(e.target.value, false)
      this.triggerChanged()
    })
  }

  setInputValue(value: string): void {
    if (this.inputs.text) this.inputs.text.value = value
  }
}
