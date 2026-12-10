// Copyright 2026 Example Inc. Licensed under the MIT License.
// SPDX-License-Identifier: MIT

/*
 Copyright 2026 Example Inc.
 Licensed under the Apache License, Version 2.0.
 */

import Foundation

/// A doc comment says what a declaration is for.
final class Cache {
    // MARK: - Storage

    //MARK: Lookup

    /** A block doc comment. */
    private var entries: [String: Int] = [:]

    // INVARIANT: entries never holds a negative count.
    func insert(_ key: String) {
        entries[key, default: 0] += 1 // SOURCE: Instruments trace, 2026-11 (FB1234).
    }

    // WORKAROUND: UIKit drops the first layout pass offscreen (FB13579), so lay out on appear.
    func layout() {}

    // SOURCE: https://developer.apple.com/documentation/uikit/uiview/layoutsubviews()
    let measuredHeight = 44.0

    // SAFETY: called only from the main actor's run loop.
    func flush() {
        let url = "https://example.com" // SOURCE: the API's documented host.
        let path = "// not a comment"
        let template = """
            // a line inside a multi-line string
            """
        _ = (url, path, template)
    }

    // swiftlint:disable:next force_unwrapping - the literal is a valid URL
    let site = URL(string: "https://example.com")!

    // swiftlint:disable no_combine - the bridge wraps a Combine-only SDK
    // swiftlint:enable no_combine
}
