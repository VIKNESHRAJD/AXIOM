#include <iostream>
#include <vector>
#include <algorithm>
#include <functional>
#include <numeric>
#include <string>
#include <set>
#include <map>
#include <queue>
#include <stack>
#include <array>
#include <cassert>
#include <utility>
using namespace std;

void show(const vector<int>& nums){
    for(int x:nums) cout << x << " ";
    cout << "\n";
}
int main(){
    vector<int> a{6,3,8,2,5,7,9};
    vector<int> heap;
    for(int x:a){
        heap.push_back(x);
        int j=heap.size()-1;
        while(j>0){
            int p=(j-1)/2;
            if(heap[p]>=heap[j]) break;
            swap(heap[p],heap[j]);
            j=p;
        }
    }
    show(heap);
}
