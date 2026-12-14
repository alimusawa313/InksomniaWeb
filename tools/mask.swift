import Foundation
import Vision
import CoreImage
import AppKit

let args = CommandLine.arguments
let inPath = args[1], outPath = args[2]
guard let img = NSImage(contentsOfFile: inPath), let cg = img.cgImage(forProposedRect: nil, context: nil, hints: nil) else { print("no image"); exit(1) }
let req = VNGenerateForegroundInstanceMaskRequest()
let handler = VNImageRequestHandler(cgImage: cg, options: [:])
try handler.perform([req])
guard let obs = req.results?.first else { print("no result"); exit(2) }
let buf = try obs.generateScaledMaskForImage(forInstances: obs.allInstances, from: handler)
let ci = CIImage(cvPixelBuffer: buf)
let ctx = CIContext()
let rep = NSBitmapImageRep(ciImage: ci)
let data = rep.representation(using: .png, properties: [:])!
try data.write(to: URL(fileURLWithPath: outPath))
print("ok \(obs.allInstances.count) instances")
