import os

let logger = Logger(subsystem: "app", category: "sync")

func report(value: Int) {
    logger.notice("value \(value, privacy: .public)")
    // print(value) in a comment stays quiet
    let text = "print(value)"
    _ = text
    // swiftlint:disable:next print_in_sources - command-line tool output
    print(value)
}
