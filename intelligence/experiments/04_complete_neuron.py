import numpy as np

print("GAMI INTELLIGENCE LAB")
print("=====================\n")

# 1. Inputs
inputs = np.array([2, 3, 4])

# 2. Weights
weights = np.array([0.1, 0.5, 0.9])

# 3. Bias
bias = 1.0

# 4. Weighted sum
weighted_sum = np.dot(inputs, weights) + bias

# 5. ReLU activation
def relu(x):
    return np.maximum(0, x)

output = relu(weighted_sum)

print("Inputs:", inputs)
print("Weights:", weights)
print("Bias:", bias)
print("Weighted sum:", weighted_sum)
print("Neuron output:", output)

print("\nNeuron completed successfully!")
