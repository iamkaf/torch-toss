plugins {
    id("dev.kikugie.stonecutter")
    id("com.iamkaf.amber.loom-remap") apply false
    id("com.iamkaf.amber.loom") apply false
    id("com.iamkaf.multiloader.root")
    id("com.iamkaf.teakit") version "0.19.0"
}

stonecutter active "26.1.2".let { multiloaderStonecutter.active(it) }

teakit {
    background.set(true)
}

multiloaderTranslations {
    projectSlug.set("torch-toss")
}
