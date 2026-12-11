;(function () {
  tinymce.PluginManager.add("mapsvg", function (editor) {
    const { __, sprintf } = wp.i18n
    // Add Button to Visual Editor Toolbar
    editor.addButton("mapsvg", {
      title: __("Add a MapSVG map", "mapsvg"),
      cmd: "mapsvg",
      image:
        "data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiBlbmNvZGluZz0idXRmLTgiPz4KPCEtLSBHZW5lcmF0b3I6IEFkb2JlIElsbHVzdHJhdG9yIDI3LjUuMCwgU1ZHIEV4cG9ydCBQbHVnLUluIC4gU1ZHIFZlcnNpb246IDYuMDAgQnVpbGQgMCkgIC0tPgo8c3ZnIHZlcnNpb249IjEuMSIgaWQ9IkxheWVyXzEiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgeG1sbnM6eGxpbms9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkveGxpbmsiIHg9IjBweCIgeT0iMHB4IgoJIHZpZXdCb3g9IjAgMCAxOTIgMTkyIiBzdHlsZT0iZW5hYmxlLWJhY2tncm91bmQ6bmV3IDAgMCAxOTIgMTkyOyIgeG1sOnNwYWNlPSJwcmVzZXJ2ZSI+CjxwYXRoIGQ9Ik05NS4yLDAuMkM0Mi41LDAuMiwwLjEsNDMuNCwwLjEsOTYuMVM0My40LDE5Miw5Ni4xLDE5MlMxOTIsMTQ4LjgsMTkyLDk2LjFTMTQ3LjksMC4yLDk1LjIsMC4yeiBNMTU4LjMsMTM5LjNIMzMKCWMtNS4yLDAtOC42LTYtNi0xMC40TDkwLDIwYzIuNi00LjMsOS41LTQuMywxMi4xLDBsNjMuMSwxMDguOUMxNjYuOSwxMzMuMiwxNjMuNSwxMzkuMywxNTguMywxMzkuM3oiLz4KPC9zdmc+Cg==",
    })

    const pickerId = `mapsvg-choose-map-${editor.id}`
    let picker
    let mapsRequest

    editor.addCommand("mapsvg", function () {
      if (!picker) {
        const addNew = jQuery("<a>", {
          href: "admin.php?page=mapsvg-config",
          target: "_blank",
          rel: "noopener",
          class: "page-title-action",
          text: __("Add New", "mapsvg"),
        })
        picker = jQuery("<div>", { class: "wrap" }).append(
          jQuery("<h1>").text(__("MapSVG maps", "mapsvg") + " ").append(addNew),
          jQuery("<div>", { class: "mapsvg-maps-list" }),
        )
        jQuery("<div>", { id: pickerId, hidden: true }).append(picker).appendTo("body")
      }

      tb_show("", `#TB_inline?inlineId=${pickerId}`)
      if (mapsRequest) return

      const list = picker.find(".mapsvg-maps-list").text(__("Loading maps…", "mapsvg"))
      mapsRequest = wp.apiFetch({ path: "/mapsvg/v1/maps" })
        .then(({ items }) => {
          list.empty()
          if (!items.length) {
            list.text(__("No maps available.", "mapsvg"))
          }
          items.forEach((map) => {
            const id = Number(map.id)
            jQuery("<a>", {
              class: "mapsvg-insert-shortcode",
              href: "#",
              text: map.title || sprintf(__("Map #%s", "mapsvg"), id),
            })
              .on("click", (event) => {
                event.preventDefault()
                editor.execCommand("mceInsertContent", false, `[mapsvg id="${id}"]`)
                tb_remove()
              })
              .appendTo(list)
          })
        })
        .catch(() => {
          list.text(__("Could not load maps list. Reopen the picker to try again.", "mapsvg"))
          mapsRequest = null
        })
    })
  })
})()
