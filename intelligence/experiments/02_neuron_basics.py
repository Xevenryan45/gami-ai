import numpy as np

print("GAMI INTELLIGENCE LAB")
print("=====================\n")

# Inputs received by the neuron
inputs = np.array([2, 3, 4])

# Weights assigned to each input
weights = np.array([0.5, 0.8, 0.2])

# Calculate the weighted sum
weighted_sum = np.dot(inputs, weights)

print("Inputs:", inputs)
print("Weights:", weights)
print("Weighted sum:", weighted_sum)

print("\nExperiment completed!")
